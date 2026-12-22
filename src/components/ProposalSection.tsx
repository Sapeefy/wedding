import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Flower2,
  Gem,
  Heart,
  RotateCcw,
} from 'lucide-react';
import {
  COUPLE_JOYFUL_PORTRAIT,
  COUPLE_POISED_PORTRAIT,
  PROPOSAL_BUTTON_PHOTO,
  PROPOSAL_CELEBRATION_PHOTO,
  PROPOSAL_MAIN_PHOTO,
  PROPOSAL_PRESENTATION_NOTE,
  REASSURING_LOVE_QUOTES,
} from '../data/storyContent';
import {FloatingHeartContainer} from './FloatingHeartContainer';
import {ScrollReveal} from './ScrollReveal';

interface ProposalSectionProps {
  flowersActive: boolean;
  onCelebrateBurst: () => void;
  onToggleFlowers: () => void;
}

const STORAGE_ACCEPTED_KEY = 'safiyanu_salima_accepted_v1';
const STORAGE_NOTE_KEY = 'safiyanu_salima_reply_note_v1';

const BUTTON_PHOTO_OPTIONS = [
  {
    src: PROPOSAL_BUTTON_PHOTO,
    label: 'Eternal White',
  },
  {
    src: COUPLE_JOYFUL_PORTRAIT,
    label: 'Warm Laughter',
  },
  {
    src: COUPLE_POISED_PORTRAIT,
    label: 'Stillness & Gold',
  },
  {
    src: '/assets/aistudio/IMG_3963_72cf572c.JPG',
    label: 'Close To You',
  },
  {
    src: '/assets/aistudio/DC4645A2-CD16-4321-9AD9-9A36BEE72AE3_5178e3a1.PNG',
    label: 'Floral Arch',
  },
  {
    src: '/assets/aistudio/DC82ED00-19F9-4805-9F4B-B20AF7CFCBCF_04e0341e.PNG',
    label: 'Hand in Hand',
  },
];

function playRomanticChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext: typeof AudioContext})
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [261.63, 329.63, 392.0, 523.25, 659.25];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.11);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.11);
      gain.gain.exponentialRampToValueAtTime(
        0.08,
        ctx.currentTime + i * 0.11 + 0.04,
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        ctx.currentTime + i * 0.11 + 1.4,
      );
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.11);
      osc.stop(ctx.currentTime + i * 0.11 + 1.45);
    });
  } catch {
    // Audio playback is optional enhancement
  }
}

export function ProposalSection({
  flowersActive,
  onCelebrateBurst,
  onToggleFlowers,
}: ProposalSectionProps) {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [buttonPhotoIndex, setButtonPhotoIndex] = useState(0);
  const [accepted, setAccepted] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_ACCEPTED_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [replyNote, setReplyNote] = useState<string>(() => {
    try {
      return (
        localStorage.getItem(STORAGE_NOTE_KEY) ??
        'Yes, my love Safiyanu — with all my heart, today and for forever, Insha Allah.'
      );
    } catch {
      return 'Yes, my love Safiyanu — with all my heart, today and for forever, Insha Allah.';
    }
  });
  const [savedNotice, setSavedNotice] = useState(false);
  const [isPromiseMinimized, setIsPromiseMinimized] = useState(false);
  const [isQuotesMinimized, setIsQuotesMinimized] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ACCEPTED_KEY, String(accepted));
    } catch {
      // Ignore storage errors
    }
  }, [accepted]);

  const activeQuote = REASSURING_LOVE_QUOTES[quoteIndex];
  const activeButtonPhoto = BUTTON_PHOTO_OPTIONS[buttonPhotoIndex];

  const handleAcceptClick = () => {
    setAccepted(true);
    onCelebrateBurst();
    playRomanticChime();
  };

  const handleSaveReply = () => {
    try {
      localStorage.setItem(STORAGE_NOTE_KEY, replyNote);
      setSavedNotice(true);
      onCelebrateBurst();
      window.setTimeout(() => setSavedNotice(false), 2600);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      id="proposal"
      className="pt-6 pb-16 md:pt-8 md:pb-20 px-6 bg-[#FBE6D4] text-[#241118]"
    >
      <div className="max-w-[1240px] mx-auto space-y-8">
        {/* Floating Heart Crest Container at Top of Proposal Section */}
        <FloatingHeartContainer />

        {!accepted ? (
          <div className="rounded-3xl border border-[#8A5A06]/70 bg-gradient-to-br from-[#2E101E] via-[#3B1526] to-[#230B16] text-white p-6 sm:p-10 lg:p-12 shadow-[0_28px_70px_-20px_rgba(46,16,30,0.45)] space-y-8">
            {/* Top Ceremonial Broadside Header */}
            <div className="border-b border-[#6B2B49]/70 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4 text-center lg:text-left">
              <div className="space-y-3 max-w-3xl">
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F3C86A]">
                  The Heart of Tonight · Spoken With Love &amp; Prayer
                </p>
                <h1 className="font-serif text-[clamp(2.5rem,5vw,4.35rem)] font-bold text-white leading-[1.02]">
                  “Salima,{' '}
                  <span className="italic text-[#F7DDA0]">
                    Would You Marry Me?
                  </span>
                  ”
                </h1>
              </div>

              <div className="text-xs text-[#EED9DF] space-y-1 shrink-0 lg:text-right">
                <p className="font-semibold uppercase tracking-[0.18em] text-[#F3C86A]">
                  Nikkah Date
                </p>
                <p className="text-sm font-medium text-[#FCEAD9]">
                  2nd January, 2027 · 2:00 PM
                </p>
                <p className="text-xs text-[#EED9DF]">Fadan Fobur, Jan Kasa</p>
              </div>
            </div>

            {/* Editorial Narrative Left + Arch Portrait Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Narrative + Portrait Picker + Full-Width Proposal Action */}
              <div className="lg:col-span-7 space-y-7 order-2 lg:order-1">
                <div className="space-y-4 text-center lg:text-left">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F3C86A]">
                    From Safiyanu’s Heart to Yours
                  </p>
                  <p className="font-serif text-2xl sm:text-[29px] text-white leading-snug">
                    Every chapter, every prayer, and every mile we walked was
                    preparing my heart to stand right in front of you and ask for
                    your hand in marriage.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1 text-xs text-[#EED9DF]">
                    <span>Sakinah · Peace</span>
                    <span aria-hidden="true">·</span>
                    <span>Mawaddah · Affection</span>
                    <span aria-hidden="true">·</span>
                    <span>Rahmah · Mercy</span>
                  </div>
                </div>

                {/* Button Medallion Photo Switcher */}
                <div className="pt-5 border-t border-[#6B2B49]/70 space-y-3">
                  <p className="text-xs font-medium text-[#EED9DF] text-center lg:text-left">
                    Choose the portrait inside your answer button:
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {BUTTON_PHOTO_OPTIONS.map((opt, idx) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setButtonPhotoIndex(idx)}
                        className={`inline-flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          idx === buttonPhotoIndex
                            ? 'bg-[#F3C86A] text-[#2E101E] border-[#F3C86A] font-semibold'
                            : 'bg-[#461A2F]/65 text-[#FCEAD9] border-[#6B2B49] hover:border-[#F3C86A]/70'
                        }`}
                      >
                        <img
                          src={opt.src}
                          alt={opt.label}
                          referrerPolicy="no-referrer"
                          className="w-7 h-7 rounded-full object-cover object-top shrink-0 border border-white/25"
                        />
                        <span className="truncate">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* FULL-WIDTH PROPOSAL ACTION DOCK WITH COUPLE PICTURE INSIDE */}
                <motion.button
                  type="button"
                  onClick={handleAcceptClick}
                  whileHover={{scale: 1.015}}
                  whileTap={{scale: 0.985}}
                  className="group w-full flex flex-col sm:flex-row items-center justify-between gap-5 px-6 py-5 rounded-2xl bg-gradient-to-r from-[#B81D3A] via-[#96142D] to-[#5E0A1D] border-2 border-[#F3C86A] shadow-[0_20px_50px_-10px_rgba(243,200,106,0.28)] text-left transition-all cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row items-center gap-5">
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-gradient-to-tr from-[#F3C86A] via-[#FFF4D2] to-[#B81D3A] shrink-0">
                      <img
                        src={activeButtonPhoto.src}
                        alt="Safiyanu and Salima together"
                        referrerPolicy="no-referrer"
                        className="w-full h-full rounded-full object-cover object-top"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#2E101E] border border-[#F3C86A] flex items-center justify-center"
                      >
                        <Heart className="w-3.5 h-3.5 text-[#F48397] fill-[#F48397]" />
                      </span>
                    </div>

                    <div className="text-center sm:text-left space-y-1">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#F7DDA0]">
                        <Gem className="w-3.5 h-3.5" />
                        <span>Tap With All Your Heart</span>
                      </span>
                      <span className="block font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                        Yes, I Will Marry You
                      </span>
                      <span className="block text-xs text-[#FCEAD9]">
                        Safiyanu &amp; Salima · 2nd January, 2027
                      </span>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#2E101E]/75 border border-[#F3C86A] text-[#F3C86A] shrink-0 group-hover:translate-x-0.5 transition-transform"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </span>
                </motion.button>
              </div>

              {/* Right Arch-Crowned Main Proposal Portrait */}
              <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
                <figure className="w-full max-w-[380px] p-2.5 bg-gradient-to-b from-[#F3C86A]/85 via-[#8A5A06]/70 to-[#461A2F] border border-[#F3C86A]/60 rounded-t-[180px] rounded-b-2xl shadow-lg">
                  <div className="relative w-full aspect-[4/5] rounded-t-[170px] rounded-b-xl overflow-hidden bg-[#190710]">
                    <img
                      src={PROPOSAL_MAIN_PHOTO}
                      alt="Safiyanu in white Agbada and Salima in white lace dress with flowing veil"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-5 pt-10 pb-4 text-center">
                      <p className="font-serif text-xl font-semibold text-[#F7DDA0] leading-tight">
                        Safiyanu &amp; Salima
                      </p>
                      <p className="text-xs text-white/90 mt-0.5">
                        Forever Begins · Insha Allah
                      </p>
                    </figcaption>
                  </div>
                </figure>
              </div>
            </div>
          </div>
        ) : (
          /* Accepted Celebration Keepsake State */
          <motion.div
            initial={{opacity: 0, scale: 0.97}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.35}}
            className="rounded-3xl border-2 border-[#F3C86A]/80 bg-gradient-to-br from-[#2E101E] via-[#3B1526] to-[#230B16] text-white p-7 sm:p-11 shadow-[0_28px_70px_-20px_rgba(46,16,30,0.45)] space-y-8"
          >
            <div className="border-b border-[#6B2B49]/70 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F3C86A]">
                  <Heart className="w-4 h-4 fill-[#F48397] text-[#F48397]" />
                  <span>Alhamdulillah · Forever Sealed With Love</span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-white leading-tight">
                  Thank You for Choosing Forever With Me, My Salima
                </h2>
              </div>
              <p className="text-xs font-medium text-[#F7DDA0] shrink-0">
                2nd January, 2027 · 2:00 PM
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-left">
              <div className="md:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[330px] aspect-[3/4] rounded-t-[130px] rounded-b-2xl overflow-hidden border-2 border-[#F3C86A]/70 bg-[#190710]">
                  <img
                    src={PROPOSAL_CELEBRATION_PHOTO}
                    alt="Safiyanu and Salima smiling in white attire"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-5 text-center">
                    <p className="font-serif text-2xl font-semibold text-[#F7DDA0]">
                      She Said Yes
                    </p>
                    <p className="text-xs text-white/90">
                      Safiyanu &amp; Salima
                    </p>
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 space-y-5">
                <p className="text-base leading-relaxed text-[#FCEAD9]">
                  May Allah fill our home with Sakinah, Mawaddah, and Rahmah,
                  and let every single day toward January 2nd, 2027 be wrapped
                  in peace and joy.
                </p>

                <div className="space-y-2.5 pt-1">
                  <label
                    htmlFor="salima-reply"
                    className="block text-xs font-semibold text-[#F3C86A]"
                  >
                    Your Forever Note to Safiyanu
                  </label>
                  <textarea
                    id="salima-reply"
                    rows={3}
                    value={replyNote}
                    onChange={(e) => setReplyNote(e.target.value)}
                    className="w-full rounded-xl bg-[#461A2F]/80 border border-[#6B2B49] px-4 py-3 text-sm text-white placeholder-[#EED9DF] focus:border-[#F3C86A] focus:outline-none"
                  />
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleSaveReply}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#F3C86A] text-[#2E101E] rounded-lg hover:bg-[#FCE09B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>
                        {savedNotice ? 'Note Saved' : 'Save My Note'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onCelebrateBurst();
                        playRomanticChime();
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#B81D3A] rounded-lg hover:bg-[#96142D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Flower2 className="w-3.5 h-3.5" />
                      <span>Shower Love Petals</span>
                    </button>

                    <button
                      type="button"
                      onClick={onToggleFlowers}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F7DDA0] border border-[#6B2B49] rounded-lg hover:bg-[#461A2F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>
                        {flowersActive ? 'Pause Petals' : 'Resume Petals'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setAccepted(false)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#EED9DF] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Replay Proposal</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Two Independent Velvet Plum & Gold Collapsible Folios */}
        <ScrollReveal delay={0.06}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Folio 1: How I Stand Before You & Ask Forever */}
            <div className="lg:col-span-7 rounded-3xl border border-[#8A5A06]/55 bg-[#FFF3E8] overflow-hidden shadow-[0_20px_48px_-26px_rgba(46,16,30,0.3)]">
              <div className="bg-gradient-to-r from-[#2E101E] via-[#3B1526] to-[#230B16] text-white px-6 py-5 sm:px-7 flex items-center justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F3C86A]">
                    <Gem className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      {PROPOSAL_PRESENTATION_NOTE.subtitle}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-[26px] font-bold text-white leading-tight">
                    {PROPOSAL_PRESENTATION_NOTE.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPromiseMinimized((prev) => !prev)}
                  aria-expanded={!isPromiseMinimized}
                  aria-controls="proposal-steps-body"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#2E101E] bg-[#F3C86A] hover:bg-[#FCE09B] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{isPromiseMinimized ? 'Expand' : 'Minimize'}</span>
                  {isPromiseMinimized ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronUp className="w-4 h-4" />
                  )}
                </button>
              </div>

              <AnimatePresence initial={false}>
                {!isPromiseMinimized && (
                  <motion.div
                    id="proposal-steps-body"
                    key="steps-body"
                    initial={{opacity: 0, y: -8}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -8}}
                    transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                  >
                    <ol className="divide-y divide-[#E7C8AE] bg-[#FFFDF9]">
                      {PROPOSAL_PRESENTATION_NOTE.steps.map((step, idx) => (
                        <li
                          key={idx}
                          className="px-6 py-4 sm:px-7 flex items-start gap-4"
                        >
                          <span className="font-serif text-xl font-bold text-[#B81D3A] tabular-nums shrink-0 pt-0.5">
                            0{idx + 1}.
                          </span>
                          <p className="text-[14.5px] leading-[1.72] text-[#3B1E28]">
                            {step}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Folio 2: Words For Your Heart */}
            <div className="lg:col-span-5 rounded-3xl border border-[#8A5A06]/55 bg-[#2E101E] text-white overflow-hidden shadow-[0_20px_48px_-26px_rgba(46,16,30,0.4)]">
              <div className="bg-gradient-to-r from-[#230B16] via-[#3B1526] to-[#2E101E] px-6 py-5 sm:px-7 border-b border-[#4D1E34] flex items-center justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F3C86A]">
                    <span>Words For Your Heart</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums text-[#FCEAD9]">
                      {quoteIndex + 1} / {REASSURING_LOVE_QUOTES.length}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-[26px] font-bold text-white leading-tight">
                    Reassuring Promises
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setIsQuotesMinimized((prev) => !prev)}
                  aria-expanded={!isQuotesMinimized}
                  aria-controls="proposal-quotes-body"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#2E101E] bg-[#F3C86A] hover:bg-[#FCE09B] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{isQuotesMinimized ? 'Expand' : 'Minimize'}</span>
                  {isQuotesMinimized ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronUp className="w-4 h-4" />
                  )}
                </button>
              </div>

              <AnimatePresence initial={false}>
                {!isQuotesMinimized && (
                  <motion.div
                    id="proposal-quotes-body"
                    key="quotes-body"
                    initial={{opacity: 0, y: -8}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -8}}
                    transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                    className="p-6 sm:p-7 space-y-6"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeQuote.id}
                        initial={{opacity: 0, y: 8}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, y: -8}}
                        transition={{duration: 0.22}}
                        className="min-h-[170px] flex flex-col justify-center space-y-4"
                      >
                        <blockquote className="font-serif italic text-2xl sm:text-[26px] text-white leading-snug">
                          {activeQuote.quote}
                        </blockquote>
                        <p className="text-sm leading-relaxed font-medium text-[#F7DDA0]">
                          {activeQuote.reassurance}
                        </p>
                      </motion.div>
                    </AnimatePresence>

                    <div className="pt-5 border-t border-[#4D1E34] flex items-center justify-between gap-4">
                      <div className="flex items-center gap-1.5">
                        {REASSURING_LOVE_QUOTES.map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            aria-label={`View love quote ${idx + 1}`}
                            onClick={() => setQuoteIndex(idx)}
                            className={`h-2 rounded-full transition-all cursor-pointer ${
                              idx === quoteIndex
                                ? 'w-7 bg-[#F3C86A]'
                                : 'w-2 bg-[#6B2B49] hover:bg-[#9C476F]'
                            }`}
                          />
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label="Previous love quote"
                          onClick={() =>
                            setQuoteIndex((prev) =>
                              prev === 0
                                ? REASSURING_LOVE_QUOTES.length - 1
                                : prev - 1,
                            )
                          }
                          className="w-9 h-9 rounded-lg border border-[#6B2B49] bg-[#461A2F] hover:bg-[#5B233E] text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next love quote"
                          onClick={() =>
                            setQuoteIndex(
                              (prev) =>
                                (prev + 1) % REASSURING_LOVE_QUOTES.length,
                            )
                          }
                          className="w-9 h-9 rounded-lg border border-[#6B2B49] bg-[#461A2F] hover:bg-[#5B233E] text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
