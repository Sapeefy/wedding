import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Heart,
  Plus,
  Send,
  Sun,
  X,
} from 'lucide-react';
import {
  COUPLE_JOYFUL_PORTRAIT,
  MORNING_LOVE_EXCHANGES,
  MorningExchange,
} from '../data/storyContent';
import {ScrollReveal} from './ScrollReveal';

const STORAGE_MORNINGS_KEY = 'safiyanu_salima_morning_messages_v2';

export function MorningMessagesSection() {
  const [exchanges, setExchanges] = useState<MorningExchange[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MORNINGS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as MorningExchange[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fall back to defaults
    }
    return MORNING_LOVE_EXCHANGES;
  });

  const [selectedId, setSelectedId] = useState<string>(
    exchanges[0]?.id ?? 'm1',
  );
  const [showAll, setShowAll] = useState(false);
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const [labelInput, setLabelInput] = useState('');
  const [salimaInput, setSalimaInput] = useState('');
  const [replyInput, setReplyInput] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MORNINGS_KEY, JSON.stringify(exchanges));
    } catch {
      // Ignore storage errors
    }
  }, [exchanges]);

  const activeIndex = Math.max(
    0,
    exchanges.findIndex((item) => item.id === selectedId),
  );
  const activeExchange = exchanges[activeIndex] ?? exchanges[0];

  const handlePrev = () => {
    if (exchanges.length === 0) return;
    const prevIdx = (activeIndex - 1 + exchanges.length) % exchanges.length;
    setSelectedId(exchanges[prevIdx].id);
  };

  const handleNext = () => {
    if (exchanges.length === 0) return;
    const nextIdx = (activeIndex + 1) % exchanges.length;
    setSelectedId(exchanges[nextIdx].id);
  };

  const handleAddExchange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!salimaInput.trim() || !replyInput.trim()) return;

    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    });

    const newItem: MorningExchange = {
      id: `custom-${Date.now()}`,
      label: labelInput.trim() || 'Our Morning Note',
      time: formattedTime,
      salimaMessage: salimaInput.trim(),
      safiyanuReply: replyInput.trim(),
      replyTime: formattedTime,
    };

    setExchanges((prev) => [newItem, ...prev]);
    setSelectedId(newItem.id);
    setLabelInput('');
    setSalimaInput('');
    setReplyInput('');
    setIsComposerOpen(false);
  };

  return (
    <section
      id="mornings"
      className="py-16 md:py-22 px-6 border-t border-[#DFB899] bg-[#F5D7BE] text-[#241118]"
    >
      <div className="max-w-[1240px] mx-auto">
        <ScrollReveal>
          <div className="rounded-3xl border border-[#8A5A06]/55 bg-[#FFFDF9] overflow-hidden shadow-[0_24px_60px_-28px_rgba(46,16,30,0.34)]">
            {/* Velvet Plum & Burnished Gold Collapsible Folio Header */}
            <div className="bg-gradient-to-r from-[#2E101E] via-[#3B1526] to-[#230B16] text-white px-6 py-5 sm:px-9 sm:py-6 border-b border-[#6B2B49]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F3C86A]">
                  <Sun
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#F3C86A] shrink-0"
                  />
                  <span className="truncate">
                    Every Morning Between Us · Habibi &amp; Habibty
                  </span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                  Our Morning Love Messages &amp; My Replies
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsMinimized((prev) => !prev)}
                aria-expanded={!isMinimized}
                aria-controls="mornings-folio-body"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#2E101E] bg-[#F3C86A] hover:bg-[#FCE09B] rounded-xl transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
              >
                <span>{isMinimized ? 'Expand Messages' : 'Minimize'}</span>
                {isMinimized ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronUp className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Collapsible Folio Body */}
            <AnimatePresence initial={false}>
              {!isMinimized && (
                <motion.div
                  id="mornings-folio-body"
                  key="mornings-folio-body"
                  initial={{opacity: 0, y: -10}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -10}}
                  transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                >
                  {/* Featured Sunrise Portrait & Action Bar */}
                  <div className="bg-[#FFF3E8] border-b border-[#E7C8AE] px-6 py-5 sm:px-9 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                    <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                      <figure className="shrink-0 w-20 sm:w-24 p-1 rounded-t-full rounded-b-xl bg-gradient-to-b from-[#F3C86A] via-[#8A5A06]/70 to-[#461A2F] border border-[#8A5A06]/40 shadow-sm">
                        <div className="relative aspect-[4/5] rounded-t-full rounded-b-lg overflow-hidden bg-[#1E0A13]">
                          <img
                            src={COUPLE_JOYFUL_PORTRAIT}
                            alt="Safiyanu and Salima laughing warmly together, Salima waving gently"
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover object-top"
                          />
                        </div>
                      </figure>

                      <div className="space-y-1 min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#96142D] tabular-nums">
                          Exchange {String(activeIndex + 1).padStart(2, '0')} of{' '}
                          {String(exchanges.length).padStart(2, '0')} · Morning
                          Joy
                        </p>
                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#241118] leading-tight truncate">
                          {activeExchange?.label ?? 'Our Morning Notes'}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-[#5D3642] max-w-xl">
                          Before the day begins, a prayer, a gentle check-in,
                          and the words we send each other every morning.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {!showAll && exchanges.length > 1 && (
                        <div className="inline-flex items-center gap-1 mr-1">
                          <button
                            type="button"
                            onClick={handlePrev}
                            aria-label="Previous morning exchange"
                            className="w-9 h-9 rounded-xl border border-[#DFB899] bg-[#FFFDF9] hover:border-[#8A5A06] text-[#241118] flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Next morning exchange"
                            className="w-9 h-9 rounded-xl border border-[#DFB899] bg-[#FFFDF9] hover:border-[#8A5A06] text-[#241118] flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => setShowAll((prev) => !prev)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          showAll
                            ? 'bg-[#2E101E] text-[#F7DDA0] border-[#2E101E]'
                            : 'bg-[#FFFDF9] text-[#241118] border-[#DFB899] hover:border-[#8A5A06]/60'
                        }`}
                      >
                        {showAll
                          ? 'Dual-Page Reader'
                          : `View All (${exchanges.length})`}
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsComposerOpen((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#B81D3A] rounded-xl hover:bg-[#96142D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isComposerOpen ? (
                          <X className="w-3.5 h-3.5" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {isComposerOpen
                            ? 'Close'
                            : 'Add Morning Message & Reply'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Inline Add Morning Message & Reply Composer */}
                  <AnimatePresence initial={false}>
                    {isComposerOpen && (
                      <motion.form
                        key="morning-composer"
                        onSubmit={handleAddExchange}
                        initial={{opacity: 0, y: -8}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, y: -8}}
                        transition={{duration: 0.2}}
                        className="border-b border-[#E7C8AE] bg-[#FFF3E8]/75 p-6 sm:px-9 sm:py-7 space-y-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7C8AE] pb-3">
                          <h3 className="font-serif text-2xl font-bold text-[#241118]">
                            Write a Morning Message &amp; Reply
                          </h3>
                          <span className="text-xs text-[#5D3642]">
                            Saved automatically on this device
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="md:col-span-2 space-y-1.5">
                            <label
                              htmlFor="morning-label"
                              className="block text-xs font-semibold text-[#43232D]"
                            >
                              Morning Moment Title
                            </label>
                            <input
                              id="morning-label"
                              type="text"
                              placeholder="e.g. Friday Morning Dua"
                              value={labelInput}
                              onChange={(e) => setLabelInput(e.target.value)}
                              className="w-full rounded-xl border border-[#DFB899] bg-white px-4 py-2.5 text-sm text-[#241118] placeholder-[#8C6470] focus:border-[#B81D3A] focus:outline-none"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label
                              htmlFor="salima-morning-msg"
                              className="block text-xs font-semibold text-[#43232D]"
                            >
                              Habibty’s Morning Message
                            </label>
                            <textarea
                              id="salima-morning-msg"
                              rows={3}
                              required
                              placeholder="Good morning, Habibi..."
                              value={salimaInput}
                              onChange={(e) => setSalimaInput(e.target.value)}
                              className="w-full rounded-xl border border-[#DFB899] bg-white px-4 py-2.5 text-sm text-[#241118] placeholder-[#8C6470] focus:border-[#B81D3A] focus:outline-none"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label
                              htmlFor="safiyanu-reply-msg"
                              className="block text-xs font-semibold text-[#43232D]"
                            >
                              My Reply (Habibi)
                            </label>
                            <textarea
                              id="safiyanu-reply-msg"
                              rows={3}
                              required
                              placeholder="Sabah al-khayr, my Habibty..."
                              value={replyInput}
                              onChange={(e) => setReplyInput(e.target.value)}
                              className="w-full rounded-xl border border-[#DFB899] bg-white px-4 py-2.5 text-sm text-[#241118] placeholder-[#8C6470] focus:border-[#B81D3A] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => setIsComposerOpen(false)}
                            className="px-4 py-2 text-xs font-medium text-[#5D3642] hover:text-[#241118] cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#2E101E] rounded-xl hover:bg-[#461A2F] border border-[#8A5A06]/50 transition-colors cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5 text-[#F3C86A]" />
                            <span>Save Morning Exchange</span>
                          </button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>

                  {/* Horizontal Numbered Timeline Strip (Focused Mode) */}
                  {!showAll && (
                    <div
                      role="tablist"
                      aria-label="Morning exchanges timeline"
                      className="bg-[#FFFDF9] border-b border-[#E7C8AE] px-4 sm:px-8 flex items-stretch gap-1 overflow-x-auto"
                    >
                      {exchanges.map((item, idx) => {
                        const isSelected = item.id === activeExchange?.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => setSelectedId(item.id)}
                            className={`relative shrink-0 px-4 py-3.5 text-left transition-colors cursor-pointer border-b-2 ${
                              isSelected
                                ? 'border-[#B81D3A] text-[#241118]'
                                : 'border-transparent text-[#6E4955] hover:text-[#241118]'
                            }`}
                          >
                            <span
                              className={`block text-[10px] font-semibold uppercase tracking-[0.16em] tabular-nums ${
                                isSelected ? 'text-[#96142D]' : 'text-[#8A5A06]'
                              }`}
                            >
                              {String(idx + 1).padStart(2, '0')} · {item.time}
                            </span>
                            <span className="mt-0.5 block font-serif text-[15px] font-semibold whitespace-nowrap">
                              {item.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Body: Stacked Paired Spreads OR Single Dual-Page Correspondence Spread */}
                  {showAll ? (
                    <div className="divide-y divide-[#DFB899]">
                      {exchanges.map((item, idx) => (
                        <article
                          key={item.id}
                          className="grid grid-cols-1 md:grid-cols-2 relative items-stretch"
                        >
                          <div className="bg-[#FFFDF9] p-6 sm:p-8 flex flex-col justify-between gap-4 border-t-2 md:border-t-0 border-[#B81D3A]">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.16em]">
                                <span className="text-[#96142D] tabular-nums">
                                  {String(idx + 1).padStart(2, '0')} ·{' '}
                                  {item.label}
                                </span>
                                <span className="text-[#7A515E] tabular-nums">
                                  Habibty · {item.time}
                                </span>
                              </div>
                              <p className="font-serif text-lg sm:text-[19px] leading-relaxed text-[#241118]">
                                “{item.salimaMessage}”
                              </p>
                            </div>
                          </div>

                          <div
                            aria-hidden="true"
                            className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#2E101E] border border-[#F3C86A] items-center justify-center shadow-sm"
                          >
                            <Heart className="w-3.5 h-3.5 text-[#F48397] fill-[#F48397]" />
                          </div>

                          <div className="bg-gradient-to-br from-[#2E101E] via-[#3B1526] to-[#230B16] text-white p-6 sm:p-8 flex flex-col justify-between gap-4 md:border-l border-[#6B2B49]/70">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.16em]">
                                <span className="inline-flex items-center gap-1.5 text-[#F3C86A]">
                                  <Heart className="w-3 h-3 fill-[#F48397] text-[#F48397]" />
                                  <span>My Reply · Habibi</span>
                                </span>
                                <span className="text-[#EED9DF] tabular-nums">
                                  {item.replyTime}
                                </span>
                              </div>
                              <p className="font-serif italic text-lg sm:text-xl leading-relaxed text-[#FCEAD9]">
                                “{item.safiyanuReply}”
                              </p>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  ) : (
                    activeExchange && (
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeExchange.id}
                          initial={{opacity: 0, y: 8}}
                          animate={{opacity: 1, y: 0}}
                          exit={{opacity: 0, y: -8}}
                          transition={{duration: 0.22}}
                          className="grid grid-cols-1 md:grid-cols-2 relative items-stretch"
                        >
                          {/* Left Page: Habibty's Morning Message */}
                          <article className="bg-[#FFFDF9] p-7 sm:p-11 border-t-[3px] border-[#B81D3A] flex flex-col justify-between gap-7">
                            <div className="space-y-5">
                              <div className="flex items-center justify-between gap-3 text-xs pb-4 border-b border-[#E7C8AE]">
                                <span className="font-semibold uppercase tracking-[0.18em] text-[#96142D]">
                                  Habibty’s Morning Note
                                </span>
                                <span className="font-medium text-[#7A515E] tabular-nums">
                                  {activeExchange.time}
                                </span>
                              </div>

                              <p className="font-serif text-xl sm:text-[23px] leading-[1.68] text-[#241118] first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88] first-letter:text-[#B81D3A]">
                                {activeExchange.salimaMessage}
                              </p>
                            </div>

                            <p className="text-xs font-medium text-[#8A5A06] pt-4 border-t border-[#E7C8AE]">
                              Sent with love before the day began
                            </p>
                          </article>

                          {/* Center Heart Seal on Seam */}
                          <div
                            aria-hidden="true"
                            className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#2E101E] border-2 border-[#F3C86A] items-center justify-center shadow-md"
                          >
                            <Heart className="w-4 h-4 text-[#F48397] fill-[#F48397]" />
                          </div>

                          {/* Right Page: Habibi's Reply */}
                          <article className="bg-gradient-to-br from-[#2E101E] via-[#3B1526] to-[#230B16] text-white p-7 sm:p-11 border-t-[3px] border-[#F3C86A] md:border-l md:border-l-[#6B2B49]/70 flex flex-col justify-between gap-7">
                            <div className="space-y-5">
                              <div className="flex items-center justify-between gap-3 text-xs pb-4 border-b border-[#6B2B49]/70">
                                <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.18em] text-[#F3C86A]">
                                  <Heart className="w-3.5 h-3.5 fill-[#F48397] text-[#F48397]" />
                                  <span>My Reply · Habibi</span>
                                </span>
                                <span className="font-medium text-[#EED9DF] tabular-nums">
                                  {activeExchange.replyTime}
                                </span>
                              </div>

                              <blockquote className="font-serif italic text-xl sm:text-[24px] leading-[1.65] text-[#FCEAD9]">
                                “{activeExchange.safiyanuReply}”
                              </blockquote>
                            </div>

                            <p className="text-xs font-medium text-[#F7DDA0] pt-4 border-t border-[#6B2B49]/70">
                              Every morning starts with peace, prayers, and
                              choosing each other again.
                            </p>
                          </article>
                        </motion.div>
                      </AnimatePresence>
                    )
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

