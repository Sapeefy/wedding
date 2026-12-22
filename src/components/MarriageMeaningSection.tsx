import {useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {ChevronDown, ChevronUp, Heart} from 'lucide-react';
import {
  COUPLE_POISED_PORTRAIT,
  DEEPER_MARRIAGE_CONTENT,
  MARRIAGE_REFLECTION,
} from '../data/storyContent';
import {ScrollReveal} from './ScrollReveal';

type ReflectionTab = 'overview' | 'meaning' | 'thoughts' | 'message';

const TABS: {id: ReflectionTab; label: string}[] = [
  {id: 'overview', label: 'What is Marriage'},
  {id: 'meaning', label: 'Deeper Meaning'},
  {id: 'thoughts', label: '7 Beautiful Thoughts'},
  {id: 'message', label: 'Growing Old Together'},
];

export function MarriageMeaningSection() {
  const [activeTab, setActiveTab] = useState<ReflectionTab>('overview');
  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <section
      id="marriage"
      className="py-16 md:py-22 px-6 border-t border-[#DFB899] bg-[#FBE6D4] text-[#241118]"
    >
      <div className="max-w-[1240px] mx-auto">
        <ScrollReveal>
          <div className="rounded-3xl border border-[#8A5A06]/55 bg-[#FFFDF9] overflow-hidden shadow-[0_24px_60px_-28px_rgba(46,16,30,0.34)]">
            {/* Velvet Plum & Burnished Gold Collapsible Folio Header */}
            <div className="bg-gradient-to-r from-[#2E101E] via-[#3B1526] to-[#230B16] text-white px-6 py-5 sm:px-9 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#6B2B49]/70">
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F3C86A]">
                  <Heart
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#F48397] fill-[#F48397] shrink-0"
                  />
                  <span className="truncate">{MARRIAGE_REFLECTION.eyebrow}</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                  The Heart &amp; Meaning of Marriage
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsMinimized((prev) => !prev)}
                aria-expanded={!isMinimized}
                aria-controls="marriage-folio-body"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#2E101E] bg-[#F3C86A] hover:bg-[#FCE09B] rounded-xl transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
              >
                <span>
                  {isMinimized ? 'Expand Reflections' : 'Minimize'}
                </span>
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
                  id="marriage-folio-body"
                  key="marriage-folio-body"
                  initial={{opacity: 0, y: -10}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -10}}
                  transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                >
                  {/* Integrated Chapter Switcher Strip */}
                  <div className="bg-[#FFF3E8] border-b border-[#E7C8AE] px-6 py-3.5 sm:px-9 flex flex-wrap items-center justify-between gap-3">
                    <div
                      role="tablist"
                      aria-label="Marriage reflection chapters"
                      className="flex flex-wrap items-center gap-1.5"
                    >
                      {TABS.map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={activeTab === tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            activeTab === tab.id
                              ? 'bg-[#2E101E] text-[#F7DDA0] border-[#2E101E]'
                              : 'bg-[#FFFDF9] text-[#5D3642] border-[#DFB899] hover:border-[#8A5A06]/60 hover:text-[#241118]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    <p className="text-xs font-medium text-[#7A515E] tabular-nums hidden md:block">
                      Chapter{' '}
                      {TABS.findIndex((t) => t.id === activeTab) + 1} of{' '}
                      {TABS.length}
                    </p>
                  </div>

                  {/* Two-Column Editorial Spread + Arch Keepsake Sidebar */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Left Reading Folio */}
                    <article className="lg:col-span-7 bg-[#FFFDF9] p-7 sm:p-10">
                      <AnimatePresence mode="wait">
                        {activeTab === 'overview' && (
                          <motion.div
                            key="tab-overview"
                            initial={{opacity: 0, y: 8}}
                            animate={{opacity: 1, y: 0}}
                            exit={{opacity: 0, y: -8}}
                            transition={{duration: 0.2}}
                            className="space-y-8"
                          >
                            <div className="space-y-4">
                              <h3 className="font-serif text-3xl font-bold text-[#241118]">
                                {MARRIAGE_REFLECTION.whatIsTitle}
                              </h3>
                              <div className="space-y-4 text-[16px] leading-[1.82] text-[#43232D]">
                                {MARRIAGE_REFLECTION.whatIsParagraphs.map(
                                  (paragraph, idx) => (
                                    <p
                                      key={idx}
                                      className={
                                        idx === 0
                                          ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88] first-letter:text-[#B81D3A]'
                                          : undefined
                                      }
                                    >
                                      {paragraph}
                                    </p>
                                  ),
                                )}
                              </div>
                            </div>

                            <div className="pt-7 border-t border-[#E7C8AE] space-y-4">
                              <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#241118] flex items-center gap-2.5">
                                <span>{MARRIAGE_REFLECTION.specialTitle}</span>
                                <Heart
                                  aria-hidden="true"
                                  className="w-5 h-5 text-[#B81D3A] fill-[#B81D3A] shrink-0"
                                />
                              </h3>
                              <div className="space-y-3.5 text-[15.5px] leading-[1.8] text-[#43232D]">
                                {MARRIAGE_REFLECTION.specialParagraphs.map(
                                  (paragraph, idx) => (
                                    <p key={idx}>{paragraph}</p>
                                  ),
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {activeTab === 'meaning' && (
                          <motion.div
                            key="tab-meaning"
                            initial={{opacity: 0, y: 8}}
                            animate={{opacity: 1, y: 0}}
                            exit={{opacity: 0, y: -8}}
                            transition={{duration: 0.2}}
                            className="space-y-6"
                          >
                            <div className="space-y-3">
                              <h3 className="font-serif text-3xl font-bold text-[#241118] flex items-center gap-2.5">
                                <span>{DEEPER_MARRIAGE_CONTENT.title}</span>
                                <Heart
                                  aria-hidden="true"
                                  className="w-5 h-5 text-[#B81D3A] fill-[#B81D3A] shrink-0"
                                />
                              </h3>
                              <div className="space-y-3.5 text-[15.5px] leading-[1.78] text-[#43232D]">
                                {DEEPER_MARRIAGE_CONTENT.introParagraphs.map(
                                  (p, idx) => (
                                    <p key={idx}>{p}</p>
                                  ),
                                )}
                              </div>
                            </div>

                            <div className="pt-6 border-t border-[#E7C8AE]">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A5A06] mb-3">
                                Marriage Means
                              </p>
                              <ul className="divide-y divide-[#E7C8AE] border-t border-b border-[#E7C8AE]">
                                {DEEPER_MARRIAGE_CONTENT.meansItems.map(
                                  (item, idx) => (
                                    <li
                                      key={item.label}
                                      className="py-3.5 flex items-start gap-4 text-[14.5px] leading-relaxed text-[#43232D]"
                                    >
                                      <span className="font-serif text-lg font-bold text-[#B81D3A] tabular-nums shrink-0">
                                        0{idx + 1}.
                                      </span>
                                      <p>
                                        <strong className="font-semibold text-[#241118]">
                                          {item.label}:
                                        </strong>{' '}
                                        {item.detail}
                                      </p>
                                    </li>
                                  ),
                                )}
                              </ul>
                            </div>
                          </motion.div>
                        )}

                        {activeTab === 'thoughts' && (
                          <motion.div
                            key="tab-thoughts"
                            initial={{opacity: 0, y: 8}}
                            animate={{opacity: 1, y: 0}}
                            exit={{opacity: 0, y: -8}}
                            transition={{duration: 0.2}}
                            className="space-y-6"
                          >
                            <div>
                              <h3 className="font-serif text-3xl font-bold text-[#241118]">
                                {DEEPER_MARRIAGE_CONTENT.beautifulThoughtsTitle}
                              </h3>
                              <p className="mt-1.5 text-sm text-[#5D3642]">
                                {DEEPER_MARRIAGE_CONTENT.beautifulThoughtsLead}
                              </p>
                            </div>

                            <ol className="divide-y divide-[#E7C8AE] border-t border-b border-[#E7C8AE]">
                              {DEEPER_MARRIAGE_CONTENT.beautifulThoughts.map(
                                (quote, idx) => (
                                  <li
                                    key={idx}
                                    className="py-4 flex items-start gap-4"
                                  >
                                    <span className="font-serif text-xl font-bold text-[#B81D3A] tabular-nums shrink-0 pt-0.5">
                                      0{idx + 1}.
                                    </span>
                                    <p className="font-serif italic text-[19px] leading-relaxed text-[#241118]">
                                      {quote}
                                    </p>
                                  </li>
                                ),
                              )}
                            </ol>
                          </motion.div>
                        )}

                        {activeTab === 'message' && (
                          <motion.div
                            key="tab-message"
                            initial={{opacity: 0, y: 8}}
                            animate={{opacity: 1, y: 0}}
                            exit={{opacity: 0, y: -8}}
                            transition={{duration: 0.2}}
                            className="space-y-7"
                          >
                            <div className="space-y-4">
                              <h3 className="font-serif text-3xl font-bold text-[#241118]">
                                {DEEPER_MARRIAGE_CONTENT.mostSpecialTitle}
                              </h3>
                              <div className="space-y-3.5 text-[15.5px] leading-[1.8] text-[#43232D]">
                                {DEEPER_MARRIAGE_CONTENT.mostSpecialParagraphs.map(
                                  (p, idx) => (
                                    <p key={idx}>{p}</p>
                                  ),
                                )}
                              </div>
                            </div>

                            <div className="pt-6 border-t border-[#E7C8AE] space-y-4">
                              <h4 className="font-serif text-2xl font-bold text-[#96142D]">
                                {DEEPER_MARRIAGE_CONTENT.specialMessageTitle}
                              </h4>
                              <div className="space-y-3.5 text-[15.5px] leading-[1.8] text-[#43232D]">
                                {DEEPER_MARRIAGE_CONTENT.specialMessageParagraphs.map(
                                  (p, idx) => (
                                    <p
                                      key={idx}
                                      className={
                                        idx ===
                                        DEEPER_MARRIAGE_CONTENT
                                          .specialMessageParagraphs.length -
                                          1
                                          ? 'font-serif italic text-xl font-semibold text-[#241118]'
                                          : undefined
                                      }
                                    >
                                      {p}
                                    </p>
                                  ),
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </article>

                    {/* Right Velvet Plum Arch Portrait & Pillars Column */}
                    <aside className="lg:col-span-5 bg-gradient-to-b from-[#2E101E] via-[#3B1526] to-[#230B16] text-white border-t lg:border-t-0 lg:border-l border-[#6B2B49]/70 p-7 sm:p-9 flex flex-col justify-between gap-7">
                      <figure className="mx-auto w-full max-w-[330px] p-2 bg-gradient-to-b from-[#F3C86A]/80 via-[#8A5A06]/65 to-[#461A2F] border border-[#F3C86A]/50 rounded-t-[160px] rounded-b-2xl">
                        <div className="relative rounded-t-[152px] rounded-b-xl overflow-hidden aspect-[4/5] bg-[#1E0A13]">
                          <img
                            src={COUPLE_POISED_PORTRAIT}
                            alt="Safiyanu and Salima seated peacefully side by side in floral white and orange-gold Ankara"
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover object-top"
                          />
                          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-4 pt-9 pb-3.5 text-center">
                            <p className="font-serif text-lg font-semibold text-[#F7DDA0]">
                              Two Hearts, One Home
                            </p>
                          </figcaption>
                        </div>
                      </figure>

                      <div className="space-y-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F3C86A]">
                          Foundations of Our Union
                        </p>

                        <ul className="divide-y divide-[#6B2B49]/65 border-t border-b border-[#6B2B49]/65">
                          {MARRIAGE_REFLECTION.pillars.map((pillar, idx) => (
                            <li
                              key={pillar}
                              className="flex items-center justify-between gap-4 py-3"
                            >
                              <span className="font-serif text-lg font-semibold text-white">
                                {pillar}
                              </span>
                              <span className="text-xs font-semibold text-[#F3C86A] tabular-nums">
                                0{idx + 1}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-4">
                        <div className="space-y-2">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F3C86A]">
                            {MARRIAGE_REFLECTION.closingLead}
                          </p>
                          <blockquote className="font-serif italic text-xl sm:text-2xl text-white leading-snug">
                            {MARRIAGE_REFLECTION.closingQuote}
                          </blockquote>
                        </div>

                        <div className="pt-4 border-t border-[#6B2B49]/65 space-y-2">
                          <p className="font-serif italic text-lg text-[#F7DDA0] leading-relaxed">
                            “If I had to choose again, I would still choose you.”
                          </p>
                          <div className="flex items-center gap-2 text-xs text-[#EED9DF]">
                            <Heart
                              aria-hidden="true"
                              className="w-4 h-4 text-[#F48397] fill-[#F48397]"
                            />
                            <span>Safiyanu &amp; Salima · Lifelong Partners</span>
                          </div>
                        </div>
                      </div>
                    </aside>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

