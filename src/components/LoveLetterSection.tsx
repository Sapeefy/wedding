import {useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {ChevronDown, ChevronUp, Heart} from 'lucide-react';
import {BRIDE_PEACH_VEIL_PORTRAIT, LOVE_LETTER} from '../data/storyContent';
import {ScrollReveal} from './ScrollReveal';

const PREVIEW_PARAGRAPH_COUNT = 4;

export function LoveLetterSection() {
  const [isMinimized, setIsMinimized] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const visibleParagraphs = isExpanded
    ? LOVE_LETTER.paragraphs
    : LOVE_LETTER.paragraphs.slice(0, PREVIEW_PARAGRAPH_COUNT);

  const remainingCount =
    LOVE_LETTER.paragraphs.length - PREVIEW_PARAGRAPH_COUNT;

  return (
    <section
      id="letter"
      className="py-16 md:py-22 px-6 border-t border-[#DFB899] bg-[#F5D7BE]"
    >
      <div className="max-w-[1120px] mx-auto">
        <ScrollReveal>
          <div className="rounded-3xl overflow-hidden border border-[#8A5A06]/55 bg-[#FFFDF9] shadow-[0_24px_60px_-28px_rgba(46,16,30,0.34)]">
            {/* Velvet Plum & Burnished Gold Collapsible Folio Header */}
            <div className="bg-gradient-to-r from-[#2E101E] via-[#3B1526] to-[#230B16] text-white px-6 py-5 sm:px-9 sm:py-6 border-b border-[#6B2B49]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F3C86A]">
                  <span className="inline-flex items-center gap-2">
                    <Heart
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#F48397] fill-[#F48397] shrink-0"
                    />
                    <span>Personal Letter</span>
                  </span>
                  <span aria-hidden="true" className="text-[#8A5A06]">
                    ·
                  </span>
                  <span className="text-[#EED9DF]">
                    Nikkah · 2nd January, 2027
                  </span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                  {LOVE_LETTER.heading}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsMinimized((prev) => !prev)}
                aria-expanded={!isMinimized}
                aria-controls="letter-folio-body"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#2E101E] bg-[#F3C86A] hover:bg-[#FCE09B] rounded-xl transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
              >
                <span>{isMinimized ? 'Expand Letter' : 'Minimize'}</span>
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
                  id="letter-folio-body"
                  key="letter-folio-body"
                  initial={{opacity: 0, y: -10}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -10}}
                  transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                  className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  {/* Left Arch Portrait & Envelope Metadata Column */}
                  <aside className="lg:col-span-4 bg-[#FFF3E8] border-b lg:border-b-0 lg:border-r border-[#E7C8AE] p-7 sm:p-8 flex flex-col justify-between gap-7">
                    <figure className="mx-auto w-full max-w-[260px] p-2 bg-gradient-to-b from-[#F3C86A] via-[#8A5A06]/75 to-[#461A2F] border border-[#8A5A06]/40 rounded-t-[150px] rounded-b-2xl shadow-md">
                      <div className="relative w-full aspect-[3/4] rounded-t-[142px] rounded-b-xl overflow-hidden bg-[#1E0A13]">
                        <img
                          src={BRIDE_PEACH_VEIL_PORTRAIT}
                          alt="Salima Saleh Arin in orange-gold Ankara gown with peach tulle veil"
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover object-top"
                        />
                        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 pt-8 pb-3 text-center">
                          <p className="font-serif text-base font-semibold text-[#F7DDA0]">
                            Salima Saleh Arin
                          </p>
                        </figcaption>
                      </div>
                    </figure>

                    <dl className="divide-y divide-[#DFB899] border-t border-b border-[#DFB899] text-xs">
                      <div className="py-3 flex items-center justify-between gap-3">
                        <dt className="font-semibold uppercase tracking-[0.16em] text-[#8A5A06]">
                          To
                        </dt>
                        <dd className="font-medium text-[#241118] text-right">
                          Salima Saleh Arin
                        </dd>
                      </div>
                      <div className="py-3 flex items-center justify-between gap-3">
                        <dt className="font-semibold uppercase tracking-[0.16em] text-[#8A5A06]">
                          From
                        </dt>
                        <dd className="font-medium text-[#241118] text-right">
                          Safiyanu Abubakar
                        </dd>
                      </div>
                      <div className="py-3 flex items-center justify-between gap-3">
                        <dt className="font-semibold uppercase tracking-[0.16em] text-[#8A5A06]">
                          Date
                        </dt>
                        <dd className="font-medium text-[#241118] text-right tabular-nums">
                          2nd January, 2027
                        </dd>
                      </div>
                    </dl>
                  </aside>

                  {/* Right Monograph Reading Sheet */}
                  <article className="lg:col-span-8 bg-[#FFFDF9] px-7 py-9 sm:px-12 sm:py-11 flex flex-col justify-between">
                    <div>
                      <p className="font-serif italic text-2xl font-semibold text-[#8A5A06] mb-7 pb-5 border-b border-[#E7C8AE]">
                        {LOVE_LETTER.salutation}
                      </p>

                      <div className="relative">
                        <div className="space-y-6 text-[16px] leading-[1.88] text-[#3B1E28]">
                          {visibleParagraphs.map((paragraph, index) => {
                            const isHighlightLine =
                              paragraph ===
                                'If there is one thing I want you to remember tonight, it is this:' ||
                              paragraph.startsWith(
                                'I am not preparing to marry you',
                              );

                            if (index === 0) {
                              return (
                                <p
                                  key={index}
                                  className="first-letter:font-serif first-letter:text-6xl first-letter:font-bold first-letter:float-left first-letter:mr-3.5 first-letter:leading-[0.85] first-letter:text-[#B81D3A]"
                                >
                                  {paragraph}
                                </p>
                              );
                            }

                            if (isHighlightLine) {
                              return (
                                <p
                                  key={index}
                                  className="font-serif italic text-2xl md:text-[26px] text-[#241118] leading-relaxed font-semibold"
                                >
                                  {paragraph}
                                </p>
                              );
                            }

                            return <p key={index}>{paragraph}</p>;
                          })}
                        </div>

                        {!isExpanded && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FFFDF9] to-transparent"
                          />
                        )}
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setIsExpanded((prev) => !prev)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#2E101E] rounded-xl hover:bg-[#461A2F] border border-[#8A5A06]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>
                            {isExpanded
                              ? 'Show Less'
                              : `Read Full Letter (${remainingCount} more paragraphs)`}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-[#F3C86A]" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[#F3C86A]" />
                          )}
                        </button>

                        {!isExpanded && (
                          <a
                            href="#story"
                            className="text-xs font-medium text-[#5D3642] hover:text-[#B81D3A] underline underline-offset-4"
                          >
                            Skip to Our Story
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="mt-10 pt-7 border-t border-[#E7C8AE] flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                      <div>
                        <p className="text-xs text-[#5D3642] mb-1">
                          With all my love, honor, and devotion
                        </p>
                        <p className="font-serif text-2xl font-bold text-[#241118]">
                          {LOVE_LETTER.signature}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#96142D]">
                        <Heart className="w-4 h-4 fill-[#B81D3A] text-[#B81D3A]" />
                        <span>2nd January, 2027</span>
                      </div>
                    </div>
                  </article>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

