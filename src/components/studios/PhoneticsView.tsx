import React, { useState, useRef, useEffect } from 'react';
import {
  Headphones,
  Volume2,
  Play,
  Timer,
  CheckCircle2,
  HelpCircle,
  Grid,
  Layers,
  Mic,
  Square,
  RotateCcw,
} from 'lucide-react';
import { MINIMAL_PAIRS_DATA } from '@/data/upword-collocations';
import {
  getPreferredDialect,
  playTextToSpeech,
  setPreferredDialect,
  stopTextToSpeech,
} from '@/services/speech';
import { BrowserAudioRecorder } from '@/services/audio-recorder';
import { Fluency432Panel, IndonesianProsodyPanel } from './ProsodyAndFluencyTabs';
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
    'soundboard' | 'prosody-id' | 'fluency-432' | 'pairs' | 'ear-training' | 'shadowing'
  >('soundboard');
  const [dialect, setDialect] = useState<'en-US' | 'en-GB'>(() => getPreferredDialect());
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [selectedPhonemeSymbol, setSelectedPhonemeSymbol] = useState<string>(PHONEME_DATA[0].symbol);
  const [activeMinimalPairIndex, setActiveMinimalPairIndex] = useState<number>(0);

  // Ear Training Drill State
  const [earSecretWord, setEarSecretWord] = useState<'A' | 'B' | null>(null);
  const [earSelectedChoice, setEarSelectedChoice] = useState<'A' | 'B' | null>(null);
  const [earScore, setEarScore] = useState<{ correct: number; total: number }>({ correct: 0, total: 0 });

  // Shadowing + Voice Recorder State
  const [shadowingCountdown, setShadowingCountdown] = useState<number>(5);
  const [isShadowingRunning, setIsShadowingRunning] = useState<boolean>(false);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);

  const shadowingIntervalRef = useRef<number | null>(null);
  const recorderRef = useRef<BrowserAudioRecorder | null>(null);

  useEffect(() => {
    recorderRef.current = new BrowserAudioRecorder();
    return () => {
      if (shadowingIntervalRef.current !== null) {
        window.clearInterval(shadowingIntervalRef.current);
      }
      stopTextToSpeech();
      recorderRef.current?.cleanup();
    };
  }, []);

  const activeMinimalPair = MINIMAL_PAIRS_DATA[activeMinimalPairIndex] || MINIMAL_PAIRS_DATA[0];

  const speak = (text: string) => {
    playTextToSpeech(text, { lang: dialect, rate: 0.92 });
  };

  const handleSelectMinimalPair = (idx: number) => {
    setActiveMinimalPairIndex(idx);
    setEarSecretWord(null);
    setEarSelectedChoice(null);
    if (shadowingIntervalRef.current !== null) {
      window.clearInterval(shadowingIntervalRef.current);
      shadowingIntervalRef.current = null;
    }
    setIsShadowingRunning(false);
    setShadowingCountdown(5);
    recorderRef.current?.revokeAudioUrl();
    setRecordedAudioUrl(null);
  };

  const handlePlaySecretWord = () => {
    let secret = earSecretWord;
    if (!secret) {
      secret = Math.random() > 0.5 ? 'A' : 'B';
      setEarSecretWord(secret);
    }
    const wordToPlay = secret === 'A' ? activeMinimalPair.wordA : activeMinimalPair.wordB;
    speak(wordToPlay);
  };

  const handleSelectEarChoice = (choice: 'A' | 'B') => {
    if (earSelectedChoice !== null) return;
    setEarSelectedChoice(choice);
    const correct = choice === earSecretWord;
    setEarScore((prev) => ({
      correct: prev.correct + (correct ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const handleNextEarRound = () => {
    const nextSecret = Math.random() > 0.5 ? 'A' : 'B';
    setEarSecretWord(nextSecret);
    setEarSelectedChoice(null);
    const wordToPlay = nextSecret === 'A' ? activeMinimalPair.wordA : activeMinimalPair.wordB;
    speak(wordToPlay);
  };

  const handleStartShadowing = () => {
    if (shadowingIntervalRef.current !== null) {
      window.clearInterval(shadowingIntervalRef.current);
    }
    speak(activeMinimalPair.contrastContext);
    setIsShadowingRunning(true);
    setShadowingCountdown(5);

    let count = 5;
    shadowingIntervalRef.current = window.setInterval(() => {
      count -= 1;
      setShadowingCountdown(count);
      if (count <= 0) {
        if (shadowingIntervalRef.current !== null) {
          window.clearInterval(shadowingIntervalRef.current);
          shadowingIntervalRef.current = null;
        }
        setIsShadowingRunning(false);
      }
    }, 1000);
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
      {/* Compact Dialect & Sub-Tab Strip */}
      <div className="apple-card rounded-3xl p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="eyebrow">Aksen Audio Native</span>
          <div className="apple-segmented-track shrink-0" role="group" aria-label="Pilih aksen pelafalan">
            {(['en-US', 'en-GB'] as const).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={dialect === code}
                onClick={() => {
                  setDialect(code);
                  setPreferredDialect(code);
                }}
                className={clsx(
                  'apple-segmented-btn',
                  dialect === code && 'apple-segmented-btn-active',
                )}
              >
                {code === 'en-US' ? 'US (GA)' : 'UK (RP)'}
              </button>
            ))}
          </div>
        </div>

        {/* 1-Row Sub-tab Switcher */}
        <div className="chips-scroll">
          {[
            { id: 'soundboard' as const, label: '44 Bunyi IPA', icon: Grid },
            { id: 'prosody-id' as const, label: 'Prioritas ID & Prosodi', icon: Volume2 },
            { id: 'fluency-432' as const, label: 'Kelancaran 4/3/2', icon: Timer },
            { id: 'pairs' as const, label: 'Minimal Pairs', icon: Layers },
            { id: 'ear-training' as const, label: 'Tes Telinga', icon: Headphones },
            { id: 'shadowing' as const, label: 'Shadowing Mic', icon: Mic },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setViewTab(tab.id);
                  if (tab.id === 'ear-training') {
                    setEarSecretWord(null);
                    setEarSelectedChoice(null);
                  }
                  if (tab.id !== 'shadowing' && isRecording) {
                    recorderRef.current?.cleanup();
                    setIsRecording(false);
                  }
                }}
                className={clsx(
                  'px-3.5 py-2 min-h-[38px] rounded-full text-xs font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 shrink-0',
                  viewTab === tab.id
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold'
                    : 'apple-sub-box text-[var(--text-secondary)]',
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: SOUNDBOARD 44 IPA (Pinned Active Card + Compact 4-Col Grid) */}
      {viewTab === 'soundboard' && (
        <div className="space-y-3.5">
          <div className="chips-scroll">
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
          <div className="p-4 sm:p-5 rounded-3xl c-rose space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-3xl font-mono font-bold bg-white/15 border border-white/25 px-3.5 py-1.5 rounded-2xl shrink-0">
                  {activePhoneme.symbol}
                </span>
                <div className="min-w-0">
                  <span className="text-[10.5px] uppercase tracking-wider font-bold opacity-80 block">
                    Simbol Terpilih
                  </span>
                  <h3 className="font-sans text-lg font-bold m-0 truncate">{activePhoneme.name}</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => speak(activePhoneme.examples[0])}
                aria-label={`Putar bunyi ${activePhoneme.symbol}`}
                className="w-11 h-11 rounded-full bg-white text-[#0b0b0d] flex items-center justify-center shrink-0 shadow-xs"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs leading-relaxed opacity-92 m-0">
              <strong>Posisi Mulut &amp; Lidah:</strong> {activePhoneme.articulationTip}
            </p>

            <div className="flex flex-wrap gap-2">
              {activePhoneme.examples.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => speak(ex)}
                  className="px-3.5 min-h-[38px] rounded-full bg-white/15 border border-white/25 text-xs font-bold text-white inline-flex items-center gap-1.5"
                >
                  <Volume2 className="w-3.5 h-3.5" />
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
                  onClick={() => {
                    setSelectedPhonemeSymbol(p.symbol);
                    speak(p.examples[0]);
                  }}
                  aria-pressed={isSelected}
                  className={clsx(
                    'p-2.5 min-h-[68px] rounded-2xl border text-center flex flex-col items-center justify-center gap-0.5 transition-all',
                    isSelected
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-transparent shadow-xs'
                      : 'apple-card border-[var(--line)] text-[var(--text-primary)]',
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
        <div className="space-y-5">
          {renderMinimalPairScroller()}

          <div className="p-5 sm:p-9 rounded-3xl apple-card space-y-6 text-center max-w-4xl mx-auto">
            <div className="space-y-2">
              <span className="font-mono text-xs bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line)] px-3.5 py-1 rounded-full uppercase font-semibold">
                Kontras Fonetik: {activeMinimalPair.phonemeContrast}
              </span>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
                {activeMinimalPair.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-3xl apple-sub-box space-y-3">
                <span className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase block font-semibold">
                  Kata A
                </span>
                <h3 className="text-4xl font-sans font-bold text-[var(--text-primary)]">
                  {activeMinimalPair.wordA}
                </h3>
                <span className="font-mono text-sm text-[var(--text-primary)] block font-semibold">
                  {activeMinimalPair.ipaA}
                </span>
                <p className="text-xs text-[var(--text-secondary)]">{activeMinimalPair.meaningA}</p>
                <button
                  type="button"
                  onClick={() => speak(activeMinimalPair.wordA)}
                  className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-bold flex items-center gap-2 mx-auto hover:opacity-90 transition-opacity shadow-xs cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Dengarkan Kata A</span>
                </button>
              </div>

              <div className="p-6 rounded-3xl apple-sub-box space-y-3">
                <span className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase block font-semibold">
                  Kata B
                </span>
                <h3 className="text-4xl font-sans font-bold text-[var(--text-primary)]">
                  {activeMinimalPair.wordB}
                </h3>
                <span className="font-mono text-sm text-[var(--text-primary)] block font-semibold">
                  {activeMinimalPair.ipaB}
                </span>
                <p className="text-xs text-[var(--text-secondary)]">{activeMinimalPair.meaningB}</p>
                <button
                  type="button"
                  onClick={() => speak(activeMinimalPair.wordB)}
                  className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-bold flex items-center gap-2 mx-auto hover:opacity-90 transition-opacity shadow-xs cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Dengarkan Kata B</span>
                </button>
              </div>
            </div>

            <div className="p-5 rounded-2xl apple-sub-box space-y-2 text-left">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase font-semibold">
                  Kalimat Kontras Pembanding:
                </span>
                <button
                  type="button"
                  onClick={() => speak(activeMinimalPair.contrastContext)}
                  className="p-2 min-h-[40px] min-w-[40px] rounded-xl text-[var(--text-primary)] hover:bg-[var(--ctrl)] flex items-center justify-center cursor-pointer"
                  aria-label="Putar kalimat kontras"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="font-sans text-base sm:text-lg text-[var(--text-primary)] italic leading-relaxed">
                "{activeMinimalPair.contrastContext}"
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: EAR TRAINING LISTENING DRILL */}
      {viewTab === 'ear-training' && (
        <div className="max-w-3xl mx-auto space-y-5">
          {renderMinimalPairScroller()}

          <div className="p-6 sm:p-9 rounded-3xl apple-card space-y-6 text-center">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--line)]">
              <span className="font-mono text-xs bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line)] px-3 py-1 rounded-full uppercase font-semibold">
                Drill Telinga: {activeMinimalPair.phonemeContrast}
              </span>
              <div className="font-mono text-xs text-[var(--text-tertiary)]">
                Akurasi:{' '}
                <strong className="text-[var(--text-primary)]">
                  {earScore.correct} / {earScore.total}
                </strong>{' '}
                ({earScore.total > 0 ? Math.round((earScore.correct / earScore.total) * 100) : 0}%)
              </div>
            </div>

            <div className="space-y-4 max-w-md mx-auto">
              <h3 className="font-sans text-2xl font-bold text-[var(--text-primary)]">
                Dengarkan &amp; Tebak Kata yang Diucapkan
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Putar suara acak antara{' '}
                <strong className="font-mono text-[var(--text-primary)]">{activeMinimalPair.wordA}</strong> ({activeMinimalPair.ipaA}) atau{' '}
                <strong className="font-mono text-[var(--text-primary)]">{activeMinimalPair.wordB}</strong> ({activeMinimalPair.ipaB}).
              </p>

              <button
                type="button"
                onClick={handlePlaySecretWord}
                className="px-6 py-3.5 min-h-[48px] rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 text-sm font-mono font-bold flex items-center justify-center gap-2 mx-auto shadow-sm transition-opacity cursor-pointer"
              >
                <Volume2 className="w-5 h-5" />
                <span>{earSecretWord !== null ? 'Putar Ulang Suara' : 'Mulai Putar Suara'}</span>
              </button>
            </div>

            {earSecretWord !== null && (
              <div className="space-y-4 pt-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-tertiary)] block font-semibold">
                  Kata mana yang baru saja kamu dengar?
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
                  {(['A', 'B'] as const).map((letter) => {
                    const word = letter === 'A' ? activeMinimalPair.wordA : activeMinimalPair.wordB;
                    const ipa = letter === 'A' ? activeMinimalPair.ipaA : activeMinimalPair.ipaB;
                    const meaning = letter === 'A' ? activeMinimalPair.meaningA : activeMinimalPair.meaningB;
                    const isChoice = earSelectedChoice === letter;
                    const isTarget = earSecretWord === letter;

                    let btnStyle = 'apple-sub-box border-[var(--line)] text-[var(--text-primary)]';
                    if (earSelectedChoice !== null) {
                      if (isTarget) {
                        btnStyle = 'bg-emerald-500/15 border-emerald-600 text-[var(--text-primary)] font-bold';
                      } else if (isChoice && !isTarget) {
                        btnStyle = 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300';
                      } else {
                        btnStyle = 'opacity-45 apple-sub-box border-transparent text-[var(--text-tertiary)]';
                      }
                    }

                    return (
                      <button
                        key={letter}
                        type="button"
                        onClick={() => handleSelectEarChoice(letter)}
                        disabled={earSelectedChoice !== null}
                        className={clsx('p-5 rounded-2xl border transition-all text-center space-y-1 cursor-pointer disabled:cursor-default', btnStyle)}
                      >
                        <span className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase block">
                          Opsi ({letter})
                        </span>
                        <h4 className="font-sans text-3xl font-bold">{word}</h4>
                        <span className="font-mono text-xs text-[var(--text-primary)] block font-semibold">{ipa}</span>
                        <p className="text-[11px] text-[var(--text-secondary)]">{meaning}</p>
                      </button>
                    );
                  })}
                </div>

                {earSelectedChoice !== null && (
                  <div
                    className={clsx(
                      'p-4 rounded-2xl border text-xs max-w-lg mx-auto space-y-3 text-left',
                      earSelectedChoice === earSecretWord
                        ? 'bg-emerald-500/10 border-emerald-500/45 text-[var(--text-primary)]'
                        : 'bg-rose-500/10 border-rose-500/40 text-rose-700 dark:text-rose-300',
                    )}
                  >
                    <div className="flex items-center gap-2 font-bold">
                      {earSelectedChoice === earSecretWord ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span>Tepat Sekali! Telingamu berhasil membedakan fonem ini.</span>
                        </>
                      ) : (
                        <>
                          <HelpCircle className="w-4 h-4 text-rose-500 shrink-0" />
                          <span>
                            Belum Tepat! Kata yang diputar adalah "
                            {earSecretWord === 'A' ? activeMinimalPair.wordA : activeMinimalPair.wordB}".
                          </span>
                        </>
                      )}
                    </div>
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      <strong>Kunci Pembeda:</strong> {activeMinimalPair.description}
                    </p>
                    <div className="flex justify-end pt-2 border-t border-[var(--line)]">
                      <button
                        type="button"
                        onClick={handleNextEarRound}
                        className="px-4 py-2.5 min-h-[44px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-bold hover:opacity-90 cursor-pointer"
                      >
                        Soal Berikutnya →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: SHADOWING LOOP + LIVE VOICE RECORDER */}
      {viewTab === 'shadowing' && (
        <div className="max-w-3xl mx-auto space-y-5">
          {renderMinimalPairScroller()}

          <div className="p-6 sm:p-9 rounded-3xl apple-card space-y-6 text-center">
            <div className="space-y-2">
              <span className="font-mono text-xs bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line)] px-3.5 py-1 rounded-full uppercase font-semibold">
                Shadowing &amp; Voice Comparison: {activeMinimalPair.phonemeContrast}
              </span>
              <h3 className="font-sans text-2xl font-bold text-[var(--text-primary)]">
                Tiru &amp; Rekam Artikulasi Kalimat Kontras
              </h3>
              <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
                Putar pelafalan penutur asli, lalu rekam suaramu sendiri untuk membandingkan artikulasi kedua fonem secara langsung.
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl apple-sub-box space-y-4 max-w-xl mx-auto text-left">
              <span className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase block font-semibold">
                Target Kalimat Shadowing ({dialect === 'en-US' ? 'US' : 'UK'}):
              </span>
              <p className="font-sans text-lg text-[var(--text-primary)] italic leading-relaxed">
                "{activeMinimalPair.contrastContext}"
              </p>

              <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-[var(--line)]">
                <button
                  type="button"
                  onClick={handleStartShadowing}
                  disabled={isShadowingRunning}
                  className="px-3.5 py-2.5 min-h-[44px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 text-xs font-bold flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  <Play className="w-4 h-4 shrink-0" />
                  <span className="truncate">{isShadowingRunning ? `${shadowingCountdown} dtk...` : 'Putar Native'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleRecording}
                  className={clsx(
                    'px-3.5 py-2.5 min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all',
                    isRecording
                      ? 'bg-rose-600 text-white animate-pulse'
                      : 'apple-card border border-[var(--line)] text-[var(--text-primary)]',
                  )}
                >
                  {isRecording ? (
                    <>
                      <Square className="w-4 h-4 shrink-0" />
                      <span>Stop</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4 shrink-0" />
                      <span>Rekam Suara</span>
                    </>
                  )}
                </button>
              </div>
              {isShadowingRunning && (
                <div className="flex items-center justify-center gap-1.5 font-mono text-xs text-[var(--text-primary)] font-bold animate-pulse">
                  <Timer className="w-4 h-4" />
                  <span>Tirukan sekarang ({shadowingCountdown} dtk)</span>
                </div>
              )}

              {micError && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-xs font-mono text-rose-700 dark:text-rose-300">
                  {micError}
                </div>
              )}

              {recordedAudioUrl && (
                <div className="pt-3 border-t border-[var(--line)] flex flex-wrap items-center gap-3">
                  <audio controls src={recordedAudioUrl} aria-label="Rekaman shadowing Anda" className="h-10 max-w-full" />
                  <button
                    type="button"
                    onClick={() => {
                      recorderRef.current?.revokeAudioUrl();
                      setRecordedAudioUrl(null);
                    }}
                    className="p-2 min-h-[44px] min-w-[44px] rounded-xl apple-card text-[var(--text-tertiary)] hover:text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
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

      {viewTab === 'prosody-id' && <IndonesianProsodyPanel dialect={dialect} />}
      {viewTab === 'fluency-432' && <Fluency432Panel />}
    </div>
  );
}
