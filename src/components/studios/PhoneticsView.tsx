import React, { useState, useRef, useEffect } from 'react';
import {
  AudioLines,
  Timer,
  Grid,
  Layers,
  Mic,
  Square,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { MINIMAL_PAIRS_DATA } from '@/data/upword-collocations';
import { BrowserAudioRecorder } from '@/services/audio-recorder';
import { playTextToSpeech, stopTextToSpeech } from '@/services/speech';
import { Fluency432Panel, IndonesianProsodyPanel } from './ProsodyAndFluencyTabs';
import { useScrollToTop } from '@/lib/scroll';
import { clsx } from 'clsx';

interface PhonemeItem {
  symbol: string;
  name: string;
  category: 'vowel-short' | 'vowel-long' | 'diphthong' | 'consonant-voiceless' | 'consonant-voiced';
  examples: string[];
  articulationTip: string;
}

const PHONEME_DATA: PhonemeItem[] = [
  // Short Vowels
  { symbol: '/ɪ/', name: 'Short I', category: 'vowel-short', examples: ['bit', 'ship', 'sit'], articulationTip: 'Bibir rileks, lidah agak tinggi di tengah mulut, bunyi pendek.' },
  { symbol: '/e/', name: 'Short E', category: 'vowel-short', examples: ['bed', 'men', 'desk'], articulationTip: 'Mulut terbuka sedang, lidah di depan, bunyi tegas dan singkat.' },
  { symbol: '/æ/', name: 'Trap A', category: 'vowel-short', examples: ['cat', 'apple', 'man'], articulationTip: 'Rahang turun lebih lebar dari huruf "e", lidah rata di dasar mulut.' },
  { symbol: '/ʌ/', name: 'Strut U', category: 'vowel-short', examples: ['cup', 'love', 'bus'], articulationTip: 'Bunyi "a" pendek sentral, mulut santai tanpa senyum.' },
  { symbol: '/ɒ/', name: 'Lot O', category: 'vowel-short', examples: ['pot', 'clock', 'hot'], articulationTip: 'Bibir agak membulat, rahang terbuka ke bawah.' },
  { symbol: '/ʊ/', name: 'Foot OO', category: 'vowel-short', examples: ['book', 'put', 'foot'], articulationTip: 'Bibir agak membulat kendur, tidak sepanjang bunyi "u" Indonesia.' },
  { symbol: '/ə/', name: 'Schwa', category: 'vowel-short', examples: ['about', 'banana', 'camera'], articulationTip: 'Bunyi paling umum dalam bahasa Inggris: sepenuhnya rileks dan netral.' },

  // Long Vowels
  { symbol: '/iː/', name: 'Long EE', category: 'vowel-long', examples: ['beat', 'sheep', 'tree'], articulationTip: 'Tersenyum lebar, lidah ditekan ke langit-langit depan, tahan panjang.' },
  { symbol: '/ɑː/', name: 'Long AH', category: 'vowel-long', examples: ['car', 'father', 'park'], articulationTip: 'Rahang terbuka lebar ke bawah seperti periksa tenggorokan ke dokter.' },
  { symbol: '/ɔː/', name: 'Long OR', category: 'vowel-long', examples: ['door', 'saw', 'walk'], articulationTip: 'Bibir membulat tegas dan maju sedikit, resonansi di belakang.' },
  { symbol: '/uː/', name: 'Long OO', category: 'vowel-long', examples: ['boot', 'blue', 'moon'], articulationTip: 'Bibir mengerucut bulat sempit, dorong suara panjang.' },
  { symbol: '/ɜː/', name: 'Nurse ER', category: 'vowel-long', examples: ['bird', 'work', 'learn'], articulationTip: 'Lidah di tengah, bibir netral, suara panjang bergetar lembut.' },

  // Diphthongs
  { symbol: '/eɪ/', name: 'Face AI', category: 'diphthong', examples: ['day', 'make', 'train'], articulationTip: 'Meluncur halus dari /e/ santai ke /ɪ/ tersenyum.' },
  { symbol: '/aɪ/', name: 'Price EYE', category: 'diphthong', examples: ['my', 'time', 'pie'], articulationTip: 'Buka lebar dari /a/ lalu meluncur naik ke /ɪ/.' },
  { symbol: '/ɔɪ/', name: 'Choice OY', category: 'diphthong', examples: ['boy', 'coin', 'voice'], articulationTip: 'Mulai dari bibir bulat /ɔ/ lalu meluncur ke /ɪ/.' },
  { symbol: '/aʊ/', name: 'Mouth OW', category: 'diphthong', examples: ['now', 'house', 'brown'], articulationTip: 'Buka dari /a/ lebar lalu mengerucutkan bibir ke /ʊ/.' },
  { symbol: '/əʊ/', name: 'Go OH', category: 'diphthong', examples: ['no', 'home', 'road'], articulationTip: 'Mulai dari schwa santai lalu membulat pelan ke /ʊ/.' },
  { symbol: '/ɪə/', name: 'Near EAR', category: 'diphthong', examples: ['here', 'ear', 'clear'], articulationTip: 'Luncurkan dari /ɪ/ ke schwa /ə/ netral.' },
  { symbol: '/eə/', name: 'Square AIR', category: 'diphthong', examples: ['hair', 'care', 'bear'], articulationTip: 'Luncurkan dari /e/ agak terbuka ke schwa /ə/.' },
  { symbol: '/ʊə/', name: 'Cure OOR', category: 'diphthong', examples: ['tour', 'poor', 'cure'], articulationTip: 'Mulai dari bibir bulat /ʊ/ meluncur ke schwa /ə/.' },

  // Voiceless Consonants
  { symbol: '/p/', name: 'Voiceless P', category: 'consonant-voiceless', examples: ['pen', 'stop', 'happy'], articulationTip: 'Letupan dua bibir tanpa getaran pita suara (hembusan udara kuat).' },
  { symbol: '/t/', name: 'Voiceless T', category: 'consonant-voiceless', examples: ['tea', 'cat', 'water'], articulationTip: 'Ujung lidah di gusi atas, letupan udara tanpa getar suara.' },
  { symbol: '/k/', name: 'Voiceless K', category: 'consonant-voiceless', examples: ['cat', 'key', 'back'], articulationTip: 'Pangkal lidah menempel ke langit-langit lunak lalu lepas.' },
  { symbol: '/f/', name: 'Voiceless F', category: 'consonant-voiceless', examples: ['fish', 'leaf', 'photo'], articulationTip: 'Gigi seri atas menyentuh bibir bawah, hembuskan udara gesek.' },
  { symbol: '/θ/', name: 'Voiceless TH', category: 'consonant-voiceless', examples: ['think', 'bath', 'mouth'], articulationTip: 'Ujung lidah dijepit ringan di antara gigi seri, tiup tanpa getar.' },
  { symbol: '/s/', name: 'Voiceless S', category: 'consonant-voiceless', examples: ['sun', 'miss', 'city'], articulationTip: 'Desisan tajam melalui celah gigi rapat.' },
  { symbol: '/ʃ/', name: 'Voiceless SH', category: 'consonant-voiceless', examples: ['she', 'wash', 'action'], articulationTip: 'Bibir agak maju monyong, hembus desisan tebal lembut.' },
  { symbol: '/tʃ/', name: 'Voiceless CH', category: 'consonant-voiceless', examples: ['chair', 'match', 'nature'], articulationTip: 'Gabungan letupan /t/ yang langsung meluncur ke /ʃ/.' },
  { symbol: '/h/', name: 'Voiceless H', category: 'consonant-voiceless', examples: ['hat', 'behind', 'who'], articulationTip: 'Hembusan napas murni dari tenggorokan tanpa hambatan mulut.' },

  // Voiced Consonants
  { symbol: '/b/', name: 'Voiced B', category: 'consonant-voiced', examples: ['book', 'cab', 'baby'], articulationTip: 'Letupan dua bibir dengan pita suara bergetar nyata.' },
  { symbol: '/d/', name: 'Voiced D', category: 'consonant-voiced', examples: ['day', 'red', 'ladder'], articulationTip: 'Ujung lidah di gusi atas dengan getaran pita suara.' },
  { symbol: '/ɡ/', name: 'Voiced G', category: 'consonant-voiced', examples: ['go', 'big', 'bag'], articulationTip: 'Pangkal lidah di langit-langit lunak dengan getaran vokal.' },
  { symbol: '/v/', name: 'Voiced V', category: 'consonant-voiced', examples: ['voice', 'give', 'never'], articulationTip: 'Gigi atas di bibir bawah bergetar kuat (bukan "F" atau "P").' },
  { symbol: '/ð/', name: 'Voiced TH', category: 'consonant-voiced', examples: ['this', 'mother', 'with'], articulationTip: 'Ujung lidah dijepit gigi sambil mendengungkan suara getar.' },
  { symbol: '/z/', name: 'Voiced Z', category: 'consonant-voiced', examples: ['zoo', 'buzz', 'busy'], articulationTip: 'Desisan seperti lebah, gigi rapat dengan getaran suara.' },
  { symbol: '/ʒ/', name: 'Voiced ZH', category: 'consonant-voiced', examples: ['vision', 'measure', 'beige'], articulationTip: 'Versi bergetar dari /ʃ/, bibir maju dengungkan suara.' },
  { symbol: '/dʒ/', name: 'Voiced J', category: 'consonant-voiced', examples: ['jump', 'bridge', 'age'], articulationTip: 'Letupan /d/ meluncur ke /ʒ/ dengan getaran kuat.' },
  { symbol: '/m/', name: 'Nasal M', category: 'consonant-voiced', examples: ['man', 'home', 'summer'], articulationTip: 'Dua bibir rapat, suara keluar melalui rongga hidung.' },
  { symbol: '/n/', name: 'Nasal N', category: 'consonant-voiced', examples: ['no', 'pen', 'funny'], articulationTip: 'Ujung lidah menutup gusi atas, suara melalui hidung.' },
  { symbol: '/ŋ/', name: 'Nasal NG', category: 'consonant-voiced', examples: ['sing', 'finger', 'ring'], articulationTip: 'Pangkal lidah menutup langit-langit lunak, dengung hidung.' },
  { symbol: '/l/', name: 'Liquid L', category: 'consonant-voiced', examples: ['light', 'bell', 'yellow'], articulationTip: 'Ujung lidah di gusi atas, udara mengalir di samping lidah.' },
  { symbol: '/r/', name: 'Liquid R', category: 'consonant-voiced', examples: ['red', 'car', 'right'], articulationTip: 'Ujung lidah melengkung ke atas tanpa menyentuh langit-langit.' },
  { symbol: '/w/', name: 'Glide W', category: 'consonant-voiced', examples: ['wet', 'queen', 'water'], articulationTip: 'Bibir bulat maju seperti /uː/ lalu membuka cepat.' },
  { symbol: '/j/', name: 'Glide Y', category: 'consonant-voiced', examples: ['yes', 'yellow', 'you'], articulationTip: 'Lidah tinggi seperti /iː/ lalu meluncur ke vokal berikutnya.' },
];

export function PhoneticsView() {
  const [viewTab, setViewTab] = useState<
    'soundboard' | 'prosody-id' | 'fluency-432' | 'pairs' | 'shadowing'
  >('soundboard');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [selectedPhonemeSymbol, setSelectedPhonemeSymbol] = useState<string>(PHONEME_DATA[0].symbol);
  const [activeMinimalPairIndex, setActiveMinimalPairIndex] = useState<number>(0);
  useScrollToTop([viewTab, activeMinimalPairIndex]);

  // Voice Recorder State
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);

  const recorderRef = useRef<BrowserAudioRecorder | null>(null);

  useEffect(() => {
    recorderRef.current = new BrowserAudioRecorder();
    return () => {
      recorderRef.current?.cleanup();
      stopTextToSpeech();
    };
  }, []);

  const activeMinimalPair = MINIMAL_PAIRS_DATA[activeMinimalPairIndex] || MINIMAL_PAIRS_DATA[0];

  const handleSelectMinimalPair = (idx: number) => {
    setActiveMinimalPairIndex(idx);
    recorderRef.current?.revokeAudioUrl();
    setRecordedAudioUrl(null);
  };

  const handleToggleRecording = async () => {
    if (!recorderRef.current) return;
    if (isRecording) {
      const url = await recorderRef.current.stopRecording();
      setIsRecording(false);
      if (url) setRecordedAudioUrl(url);
    } else {
      setMicError(null);
      const started = await recorderRef.current.startRecording();
      if (started) {
        setIsRecording(true);
        setRecordedAudioUrl(null);
      } else {
        setMicError('Izin mikrofon diperlukan untuk merekam suara shadowing di perangkat ini.');
      }
    }
  };

  const filteredPhonemes = PHONEME_DATA.filter((p) =>
    activeCategoryFilter === 'all' ? true : p.category === activeCategoryFilter,
  );
  const activePhoneme =
    filteredPhonemes.find((p) => p.symbol === selectedPhonemeSymbol) ||
    filteredPhonemes[0] ||
    PHONEME_DATA[0];

  const renderMinimalPairScroller = () => (
    <div className="chips-scroll" role="tablist" aria-label="Pilih kontras minimal pair">
      {MINIMAL_PAIRS_DATA.map((mp, idx) => (
        <button
          key={mp.id}
          type="button"
          role="tab"
          aria-selected={activeMinimalPairIndex === idx}
          onClick={() => handleSelectMinimalPair(idx)}
          className={clsx(
            'px-4 py-2 min-h-[40px] rounded-2xl text-xs font-mono whitespace-nowrap transition-all shrink-0',
            activeMinimalPairIndex === idx
              ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold shadow-xs'
              : 'apple-card text-[var(--text-secondary)]',
          )}
        >
          {mp.phonemeContrast}
        </button>
      ))}
    </div>
  );

  return (
    <div className="space-y-4 max-w-6xl mx-auto pb-8">
      {/* Sub-Tab Switcher */}
      <div className="chips-scroll" style={{ marginTop: 0 }}>
        {[
          { id: 'soundboard' as const, label: '44 Bunyi IPA', icon: Grid },
          { id: 'prosody-id' as const, label: 'Prioritas ID & Prosodi', icon: AudioLines },
          { id: 'fluency-432' as const, label: 'Kelancaran 4/3/2', icon: Timer },
          { id: 'pairs' as const, label: 'Minimal Pairs', icon: Layers },
          { id: 'shadowing' as const, label: 'Rekam Pelafalan', icon: Mic },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setViewTab(tab.id);
                if (tab.id !== 'shadowing' && isRecording) {
                  recorderRef.current?.cleanup();
                  setIsRecording(false);
                }
              }}
              className={clsx('chip-pill', viewTab === tab.id && 'on')}
              style={{ minHeight: 38, padding: '0 13px', fontSize: 12 }}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: 44 IPA ARTICULATION GUIDE */}
      {viewTab === 'soundboard' && (
        <div className="space-y-3.5">
          <div className="chips-scroll" style={{ marginBlock: 0 }}>
            {[
              { id: 'all', label: 'Semua (44)' },
              { id: 'vowel-short', label: 'Short Vowels' },
              { id: 'vowel-long', label: 'Long Vowels' },
              { id: 'diphthong', label: 'Diphthongs' },
              { id: 'consonant-voiceless', label: 'Voiceless' },
              { id: 'consonant-voiced', label: 'Voiced' },
            ].map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveCategoryFilter(filter.id)}
                className={clsx('chip-pill', activeCategoryFilter === filter.id && 'on')}
                style={{ minHeight: 36, padding: '0 12px', fontSize: 12 }}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Pinned Active Phoneme Articulation Card */}
          <div className="p-4 sm:p-5 rounded-3xl sol c-rose space-y-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-3xl font-mono font-bold bg-black/25 border border-white/20 px-3.5 py-1.5 rounded-2xl shrink-0">
                {activePhoneme.symbol}
              </span>
              <div className="min-w-0">
                <span className="text-[10.5px] uppercase tracking-wider font-bold opacity-80 block">
                  Simbol Terpilih
                </span>
                <h3 className="text-lg font-bold m-0 truncate text-white">{activePhoneme.name}</h3>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-white/90 m-0">
              <strong>Posisi Mulut &amp; Lidah:</strong> {activePhoneme.articulationTip}
            </p>

            <div className="flex flex-wrap gap-2">
              {activePhoneme.examples.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => playTextToSpeech(ex, { rate: 0.88 })}
                  aria-label={`Dengar pelafalan ${ex}`}
                  className="px-3.5 min-h-[38px] rounded-full bg-black/25 border border-white/25 text-xs font-bold text-white inline-flex items-center gap-1.5 active:scale-95 transition-transform"
                >
                  <Volume2 className="w-3.5 h-3.5 opacity-90" />
                  <span>{ex}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Compact 4-Column Mobile IPA Symbol Grid */}
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
            {filteredPhonemes.map((p) => {
              const isSelected = p.symbol === activePhoneme.symbol;
              return (
                <button
                  key={p.symbol}
                  type="button"
                  onClick={() => setSelectedPhonemeSymbol(p.symbol)}
                  aria-pressed={isSelected}
                  className={clsx(
                    'p-2.5 min-h-[68px] rounded-2xl border text-center flex flex-col items-center justify-center gap-0.5 transition-all',
                    isSelected
                      ? 'bg-[var(--cta)] text-[var(--ctat)] border-transparent shadow-xs'
                      : 'apple-card border-[var(--line)] text-[var(--ink)]',
                  )}
                >
                  <span className="text-lg font-mono font-bold leading-none">{p.symbol}</span>
                  <span className="text-[10px] opacity-75 truncate max-w-full">
                    {p.examples[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: MINIMAL PAIRS COMPARATIVE VIEW */}
      {viewTab === 'pairs' && (
        <div className="space-y-4">
          {renderMinimalPairScroller()}

          <div className="p-5 rounded-3xl apple-card space-y-5 text-center max-w-4xl mx-auto">
            <div className="space-y-2">
              <span className="chip">{activeMinimalPair.phonemeContrast}</span>
              <p className="text-xs sm:text-sm text-[var(--mut)] max-w-xl mx-auto leading-relaxed m-0">
                {activeMinimalPair.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => playTextToSpeech(activeMinimalPair.wordA, { rate: 0.88 })}
                className="p-5 rounded-2xl apple-sub-box space-y-1.5 text-center active:scale-[0.99] transition-transform"
              >
                <span className="eyebrow inline-flex items-center justify-center gap-1">
                  <Volume2 className="w-3.5 h-3.5" /> Kata A
                </span>
                <h3 className="text-3xl font-bold text-[var(--ink)] m-0">
                  {activeMinimalPair.wordA}
                </h3>
                <span className="text-sm text-[var(--ink)] block font-semibold">
                  {activeMinimalPair.ipaA}
                </span>
                <p className="text-xs text-[var(--mut)] m-0">{activeMinimalPair.meaningA}</p>
              </button>

              <button
                type="button"
                onClick={() => playTextToSpeech(activeMinimalPair.wordB, { rate: 0.88 })}
                className="p-5 rounded-2xl apple-sub-box space-y-1.5 text-center active:scale-[0.99] transition-transform"
              >
                <span className="eyebrow inline-flex items-center justify-center gap-1">
                  <Volume2 className="w-3.5 h-3.5" /> Kata B
                </span>
                <h3 className="text-3xl font-bold text-[var(--ink)] m-0">
                  {activeMinimalPair.wordB}
                </h3>
                <span className="text-sm text-[var(--ink)] block font-semibold">
                  {activeMinimalPair.ipaB}
                </span>
                <p className="text-xs text-[var(--mut)] m-0">{activeMinimalPair.meaningB}</p>
              </button>
            </div>

            <div className="p-4 rounded-2xl apple-sub-box space-y-2 text-left">
              <div className="between" style={{ alignItems: 'center' }}>
                <span className="eyebrow block">Kalimat Kontras Pembanding</span>
                <button
                  type="button"
                  onClick={() => playTextToSpeech(activeMinimalPair.contrastContext, { rate: 0.9 })}
                  className="chip-pill"
                  style={{ minHeight: 36, padding: '0 12px', fontSize: 11.5 }}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Dengar</span>
                </button>
              </div>
              <p className="text-base text-[var(--ink)] italic leading-relaxed m-0">
                &ldquo;{activeMinimalPair.contrastContext}&rdquo;
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SELF-RECORDING ARTICULATION SANDBOX */}
      {viewTab === 'shadowing' && (
        <div className="max-w-3xl mx-auto space-y-4">
          {renderMinimalPairScroller()}

          <div className="p-5 rounded-3xl apple-card space-y-4 text-center">
            <div className="space-y-1.5">
              <span className="chip">{activeMinimalPair.phonemeContrast}</span>
              <h3 className="text-xl font-bold text-[var(--ink)] m-0">
                Rekam &amp; Evaluasi Artikulasi
              </h3>
              <p className="text-xs text-[var(--mut)] max-w-md mx-auto leading-relaxed m-0">
                Lafalkan kalimat kontras di bawah dengan lantang, lalu putar ulang rekamanmu untuk memeriksa perbedaan bunyinya.
              </p>
            </div>

            <div className="p-4 rounded-2xl apple-sub-box space-y-4 max-w-xl mx-auto text-left">
              <span className="eyebrow block">Kalimat Target</span>
              <p className="text-base font-semibold text-[var(--ink)] italic leading-relaxed m-0">
                &ldquo;{activeMinimalPair.contrastContext}&rdquo;
              </p>

              <button
                type="button"
                onClick={handleToggleRecording}
                className={clsx(
                  'w-full px-4 py-2.5 min-h-[44px] rounded-full text-xs font-bold flex items-center justify-center gap-2 transition-all',
                  isRecording
                    ? 'glass-state-ok ring-2 ring-[var(--accent)]/35'
                    : 'bg-[var(--cta)] text-[var(--ctat)]',
                )}
              >
                {isRecording ? (
                  <>
                    <Square className="w-4 h-4 shrink-0" />
                    <span>Stop Rekaman</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4 shrink-0" />
                    <span>Rekam Suaramu</span>
                  </>
                )}
              </button>

              {micError && (
                <div className="p-3 rounded-xl bg-[var(--ao-error-bg)] border border-[var(--ao-error-border)] text-xs text-[var(--ink)]">
                  {micError}
                </div>
              )}

              {recordedAudioUrl && (
                <div className="pt-3 border-t border-[var(--line)] flex flex-wrap items-center gap-3">
                  <audio controls src={recordedAudioUrl} aria-label="Rekaman suara Anda" className="h-10 max-w-full" />
                  <button
                    type="button"
                    onClick={() => {
                      recorderRef.current?.revokeAudioUrl();
                      setRecordedAudioUrl(null);
                    }}
                    className="p-2 min-h-[40px] min-w-[40px] rounded-full apple-card text-[var(--mut)] flex items-center justify-center"
                    aria-label="Hapus rekaman dan coba lagi"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {viewTab === 'prosody-id' && <IndonesianProsodyPanel />}
      {viewTab === 'fluency-432' && <Fluency432Panel />}
    </div>
  );
}
