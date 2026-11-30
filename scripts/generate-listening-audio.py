"""
Synthesizes real multi-speaker Neural Studio MP3 tracks for all 6 Upword
Listening Comprehension tracks (IELTS Section 1-4 & TOEFL Conversation/Lecture)
plus exact per-segment timestamp manifests for both Upword-app and Upword-web.
"""

import asyncio
import json
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

import edge_tts

APP_ROOT = Path(r"D:\Project\Upword\Upword-app")
WEB_ROOT = Path(r"D:\Project\Upword\Upword-web")
DATA_FILE = APP_ROOT / "src" / "data" / "listening-studio-data.ts"

APP_AUDIO_DIR = APP_ROOT / "public" / "audio" / "listening"
WEB_AUDIO_DIR = WEB_ROOT / "public" / "audio" / "listening"

APP_MANIFEST = APP_ROOT / "src" / "data" / "listening-audio-manifest.ts"
WEB_MANIFEST = WEB_ROOT / "src" / "data" / "listening-audio-manifest.ts"

PAUSE_SEC = 0.45

VOICE_MAP = {
    "Housing Officer (UK)": ("en-GB-RyanNeural", "-2%"),
    "Nadia (Student)": ("en-US-JennyNeural", "+0%"),
    "Conservatory Guide (UK)": ("en-GB-SoniaNeural", "-3%"),
    "Dr. Patel (Supervisor)": ("en-GB-LibbyNeural", "-2%"),
    "Raka (Student)": ("en-US-GuyNeural", "+0%"),
    "Prof. Henderson (UK)": ("en-GB-RyanNeural", "-5%"),
    "Student (US)": ("en-US-AriaNeural", "+0%"),
    "Department Coordinator (US)": ("en-US-ChristopherNeural", "-2%"),
    "Prof. Miller (US)": ("en-US-GuyNeural", "-4%"),
}


def parse_tracks(ts_path: Path) -> list[dict]:
    """Parse track IDs and dialogue segments from listening-studio-data.ts."""
    raw = ts_path.read_text(encoding="utf-8")
    # Extract each track block by id: "listen-..."
    track_matches = list(re.finditer(r'id:\s*"(listen-[^"]+)"', raw))
    tracks = []
    for i, m in enumerate(track_matches):
        track_id = m.group(1)
        start = m.start()
        end = track_matches[i + 1].start() if i + 1 < len(track_matches) else len(raw)
        chunk = raw[start:end]

        seg_block = re.search(r"segments:\s*\[([\s\S]*?)\]\s*,\s*keyVocabulary:", chunk)
        if not seg_block:
            raise RuntimeError(f"Could not locate segments for {track_id}")

        segments = []
        for sm in re.finditer(
            r'speaker:\s*"([^"]+)"[\s\S]*?lang:\s*"([^"]+)"[\s\S]*?text:\s*"((?:[^"\\]|\\.)+)"',
            seg_block.group(1),
        ):
            speaker = sm.group(1)
            lang = sm.group(2)
            text = json.loads(f'"{sm.group(3)}"')
            segments.append({"speaker": speaker, "lang": lang, "text": text})

        if not segments:
            raise RuntimeError(f"Parsed 0 segments for {track_id}")
        tracks.append({"id": track_id, "segments": segments})
    return tracks


def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


async def synth_segment(text: str, voice: str, rate: str, out_mp3: Path) -> None:
    comm = edge_tts.Communicate(text=text, voice=voice, rate=rate)
    await comm.save(str(out_mp3))


async def build_all() -> None:
    tracks = parse_tracks(DATA_FILE)
    APP_AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    WEB_AUDIO_DIR.mkdir(parents=True, exist_ok=True)

    manifest: dict[str, dict] = {}
    total_bytes = 0

    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        pause_wav = tmp_dir / "pause.wav"
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-f",
                "lavfi",
                "-i",
                "anullsrc=r=24000:cl=mono",
                "-t",
                str(PAUSE_SEC),
                "-c:a",
                "pcm_s16le",
                str(pause_wav),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

        for track in tracks:
            tid = track["id"]
            print(f"Synthesizing {tid} ({len(track['segments'])} segments)...")
            concat_inputs: list[Path] = []
            seg_timings: list[dict] = []
            cursor = 0.0

            for idx, seg in enumerate(track["segments"]):
                voice, rate = VOICE_MAP.get(
                    seg["speaker"],
                    ("en-GB-RyanNeural", "-2%") if seg["lang"] == "en-GB" else ("en-US-JennyNeural", "+0%"),
                )
                raw_mp3 = tmp_dir / f"{tid}_seg{idx}.mp3"
                norm_wav = tmp_dir / f"{tid}_seg{idx}.wav"

                await synth_segment(seg["text"], voice, rate, raw_mp3)
                # Convert to clean 24kHz mono WAV and trim excessive edge silence
                subprocess.run(
                    [
                        "ffmpeg",
                        "-y",
                        "-i",
                        str(raw_mp3),
                        "-ar",
                        "24000",
                        "-ac",
                        "1",
                        "-af",
                        "silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,areverse",
                        "-c:a",
                        "pcm_s16le",
                        str(norm_wav),
                    ],
                    check=True,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )

                dur = probe_duration(norm_wav)
                start_sec = round(cursor, 2)
                end_sec = round(cursor + dur, 2)
                seg_timings.append(
                    {
                        "index": idx,
                        "startSec": start_sec,
                        "endSec": end_sec,
                    }
                )
                concat_inputs.append(norm_wav)
                cursor += dur

                if idx < len(track["segments"]) - 1:
                    concat_inputs.append(pause_wav)
                    cursor += PAUSE_SEC

            list_file = tmp_dir / f"{tid}_list.txt"
            list_file.write_text(
                "\n".join(f"file '{p.as_posix()}'" for p in concat_inputs),
                encoding="utf-8",
            )

            app_out = APP_AUDIO_DIR / f"{tid}.mp3"
            subprocess.run(
                [
                    "ffmpeg",
                    "-y",
                    "-f",
                    "concat",
                    "-safe",
                    "0",
                    "-i",
                    str(list_file),
                    "-af",
                    "loudnorm=I=-16:TP=-1.5:LRA=11",
                    "-ar",
                    "24000",
                    "-ac",
                    "1",
                    "-b:a",
                    "48k",
                    "-c:a",
                    "libmp3lame",
                    str(app_out),
                ],
                check=True,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )

            web_out = WEB_AUDIO_DIR / f"{tid}.mp3"
            shutil.copy2(app_out, web_out)

            final_dur = round(probe_duration(app_out), 2)
            size_kb = round(app_out.stat().st_size / 1024, 1)
            total_bytes += app_out.stat().st_size
            print(f"  -> {app_out.name}: {final_dur}s, {size_kb} KB")

            manifest[tid] = {
                "src": f"/audio/listening/{tid}.mp3",
                "durationSec": final_dur,
                "segments": seg_timings,
            }

    ts_content = (
        "// Auto-generated by scripts/generate-listening-audio.py\n"
        "// Real multi-speaker Neural Studio MP3 tracks & exact per-segment timestamps.\n\n"
        "export interface ListeningSegmentTiming {\n"
        "  index: number;\n"
        "  startSec: number;\n"
        "  endSec: number;\n"
        "}\n\n"
        "export interface ListeningAudioEntry {\n"
        "  src: string;\n"
        "  durationSec: number;\n"
        "  segments: ListeningSegmentTiming[];\n"
        "}\n\n"
        f"export const LISTENING_AUDIO_MANIFEST: Record<string, ListeningAudioEntry> = {json.dumps(manifest, indent=2)};\n"
    )

    APP_MANIFEST.write_text(ts_content, encoding="utf-8")
    WEB_MANIFEST.write_text(ts_content, encoding="utf-8")
    print(f"Done! Total size across {len(tracks)} tracks: {round(total_bytes / 1024 / 1024, 2)} MB")


if __name__ == "__main__":
    asyncio.run(build_all())
