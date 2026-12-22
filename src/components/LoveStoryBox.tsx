import {useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Layers,
} from 'lucide-react';
import {STORY_CHAPTERS, STORY_META} from '../data/storyContent';
import {ScrollReveal} from './ScrollReveal';

const CHAPTER_PREVIEW_COUNT = 3;

export function LoveStoryBox() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'chapter' | 'all'>('chapter');
  const [expandedChapters, setExpandedChapters] = useState<
    Record<number, boolean>
  >({});

  const currentChapter = STORY_CHAPTERS[activeIndex];
  const progressPercent = Math.round(
    ((activeIndex + 1) / STORY_CHAPTERS.length) * 100,
  );

  const toggleChapterExpanded = (chapterId: number) => {
    setExpandedChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  const isCurrentExpanded = Boolean(expandedChapters[currentChapter.id]);
  const hasMoreInCurrent =
    currentChapter.paragraphs.length > CHAPTER_PREVIEW_COUNT;
  const visibleCurrentParagraphs =
    isCurrentExpanded || !hasMoreInCurrent
      ? currentChapter.paragraphs
      : currentChapter.paragraphs.slice(0, CHAPTER_PREVIEW_COUNT);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? STORY_CHAPTERS.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === STORY_CHAPTERS.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <section
      id="story"
      className="py-16 md:py-22 px-6 border-t border-[#DFB899] bg-[#FBE6D4]"
    >
      <div className="max-w-[1240px] mx-auto">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A5A06]">
              {STORY_META.subtitle}
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#241118] leading-tight">
              {STORY_META.title}
            </h2>
            <p className="font-serif italic text-xl text-[#5D3642] leading-relaxed">
              {STORY_META.epigraph}
            </p>
          </div>

          <div
            role="group"
            aria-label="Story reading mode"
            className="inline-flex items-center gap-1 p-1 bg-[#FFF3E8] border border-[#DFB899] rounded-xl self-start md:self-auto shrink-0"
          >
            <button
              type="button"
              onClick={() => setViewMode('chapter')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'chapter'
                  ? 'bg-[#B81D3A] text-white'
                  : 'text-[#5D3642] hover:text-[#241118]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Chapter Rail</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-[#B81D3A] text-white'
                  : 'text-[#5D3642] hover:text-[#241118]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Read All 6 Chapters</span>
            </button>
          </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          {viewMode === 'chapter' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Vertical Chapter Index Rail */}
            <aside className="lg:col-span-4 rounded-2xl border border-[#DFB899] bg-[#FFF3E8] p-5 space-y-4">
              <div className="flex items-center justify-between text-xs text-[#5D3642]">
                <span className="font-semibold uppercase tracking-widest text-[#96142D]">
                  Chapters
                </span>
                <span className="tabular-nums font-medium">
                  0{activeIndex + 1} / 0{STORY_CHAPTERS.length}
                </span>
              </div>

              <div className="w-full h-1.5 bg-[#F5D7BE] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#B81D3A] transition-all duration-300"
                  style={{width: `${progressPercent}%`}}
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2">
                {STORY_CHAPTERS.map((chapter, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#2E101E] text-white border-[#2E101E]'
                          : 'bg-[#FBE6D4]/60 text-[#43232D] border-[#E7C8AE] hover:border-[#B81D3A]'
                      }`}
                    >
                      <p
                        className={`text-[10px] font-semibold uppercase tracking-widest ${
                          isActive ? 'text-[#F3C86A]' : 'text-[#96142D]'
                        }`}
                      >
                        {chapter.numberLabel}
                      </p>
                      <p className="mt-1 font-serif text-base font-semibold leading-snug line-clamp-1">
                        {chapter.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right Story Stage */}
            <div className="lg:col-span-8 rounded-2xl border border-[#DFB899] bg-[#FFF3E8] overflow-hidden shadow-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentChapter.id}
                  initial={{opacity: 0, y: 10}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -8}}
                  transition={{duration: 0.25}}
                >
                  {/* Velvet Plum & Gold Arch Portrait Spread */}
                  <div className="bg-gradient-to-br from-[#2E101E] via-[#3B1526] to-[#230B16] text-white p-6 sm:p-8 border-b border-[#4D1E34]">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
                      {/* Left Unobstructed Arch Portrait Frame */}
                      <div className="md:col-span-5 flex justify-center">
                        <figure className="w-full max-w-[260px] p-2 rounded-t-[130px] rounded-b-2xl bg-gradient-to-b from-[#F3C86A]/85 via-[#8A5A06]/70 to-[#461A2F] border border-[#F3C86A]/55 shadow-lg">
                          <div className="relative w-full aspect-[3/4] rounded-t-[122px] rounded-b-xl overflow-hidden bg-[#190710]">
                            <img
                              src={currentChapter.image}
                              alt={currentChapter.imageAlt}
                              referrerPolicy="no-referrer"
                              className="absolute inset-0 w-full h-full object-cover object-top"
                            />
                          </div>
                        </figure>
                      </div>

                      {/* Right Editorial Chapter Header & Pull-Quote */}
                      <div className="md:col-span-7 space-y-4 text-center md:text-left">
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-xs">
                          <span className="font-semibold uppercase tracking-[0.18em] text-[#F3C86A]">
                            {currentChapter.numberLabel}
                          </span>
                          <span aria-hidden="true" className="text-[#EED9DF]">
                            ·
                          </span>
                          <span className="font-medium text-[#FCEAD9]">
                            {currentChapter.subtitle}
                          </span>
                        </div>

                        <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-[1.08]">
                          {currentChapter.title}
                        </h3>

                        <blockquote className="pt-3 border-t border-[#6B2B49]/70 font-serif italic text-lg sm:text-xl text-[#F7DDA0] leading-relaxed">
                          “{currentChapter.highlightQuote.replace(/^[“"]|[”"]$/g, '')}”
                        </blockquote>

                        <p className="text-xs text-[#EED9DF] tabular-nums">
                          Chapter {String(activeIndex + 1).padStart(2, '0')} of{' '}
                          {String(STORY_CHAPTERS.length).padStart(2, '0')} ·
                          Safiyanu &amp; Salima
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Story Prose */}
                  <div className="p-7 sm:p-10 space-y-6">
                    <div className="space-y-4 text-[15.5px] leading-[1.82] text-[#3B1E28]">
                      {visibleCurrentParagraphs.map((p, idx) => (
                        <p
                          key={idx}
                          className={
                            idx === 0
                              ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88] first-letter:text-[#B81D3A]'
                              : undefined
                          }
                        >
                          {p}
                        </p>
                      ))}
                    </div>

                    {hasMoreInCurrent && (
                      <button
                        type="button"
                        onClick={() => toggleChapterExpanded(currentChapter.id)}
                        aria-expanded={isCurrentExpanded}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#241118] bg-[#FBE6D4] border border-[#DFB899] rounded-lg hover:bg-[#F5D7BE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>
                          {isCurrentExpanded ? 'Read Less' : 'Read More'}
                        </span>
                        {isCurrentExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}

                    {currentChapter.quranVerse && (
                      <div className="p-6 rounded-xl bg-[#FBE6D4]/75 border border-[#DFB899]">
                        <p className="text-xs font-semibold tracking-wider uppercase text-[#8A5A06]">
                          {currentChapter.quranVerse.reference}
                        </p>
                        <p className="mt-2 font-serif italic text-xl text-[#241118] leading-relaxed">
                          {currentChapter.quranVerse.translation}
                        </p>
                      </div>
                    )}

                    <div className="pt-5 border-t border-[#E7C8AE] flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#241118] border border-[#DFB899] rounded-xl hover:bg-[#FBE6D4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Previous</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 px-5 py-2 text-xs font-medium text-white bg-[#B81D3A] rounded-xl hover:bg-[#96142D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>
                          {activeIndex === STORY_CHAPTERS.length - 1
                            ? 'Back to Chapter 1'
                            : 'Next Chapter'}
                        </span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#DFB899] bg-[#FFF3E8] overflow-hidden divide-y divide-[#E7C8AE]">
            {STORY_CHAPTERS.map((chapter) => {
              const isChapExpanded = Boolean(expandedChapters[chapter.id]);
              const hasMore = chapter.paragraphs.length > 2;
              const shownParagraphs =
                isChapExpanded || !hasMore
                  ? chapter.paragraphs
                  : chapter.paragraphs.slice(0, 2);

              return (
                <div
                  key={chapter.id}
                  className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div className="relative lg:col-span-5 aspect-[4/5] lg:aspect-auto lg:min-h-[340px] bg-[#2E101E] border-b lg:border-b-0 lg:border-r border-[#DFB899]">
                    <img
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="lg:col-span-7 p-8 sm:p-10">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#96142D]">
                      <span>{chapter.numberLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#5D3642]">
                        {chapter.subtitle}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-3xl font-bold text-[#241118]">
                      {chapter.title}
                    </h3>
                    <div className="mt-5 space-y-3.5 text-[15px] leading-[1.78] text-[#3B1E28]">
                      {shownParagraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                    {hasMore && (
                      <button
                        type="button"
                        onClick={() => toggleChapterExpanded(chapter.id)}
                        aria-expanded={isChapExpanded}
                        className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#241118] bg-[#FBE6D4] border border-[#DFB899] rounded-lg hover:bg-[#F5D7BE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>
                          {isChapExpanded ? 'Show Less' : 'Read More'}
                        </span>
                        {isChapExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                    {chapter.quranVerse && (
                      <div className="mt-6 p-5 rounded-xl bg-[#FBE6D4]/75 border border-[#DFB899]">
                        <p className="text-xs font-semibold text-[#8A5A06]">
                          {chapter.quranVerse.reference}
                        </p>
                        <p className="mt-1.5 font-serif italic text-lg text-[#241118]">
                          {chapter.quranVerse.translation}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Epilogue Strip */}
        <div className="mt-6 rounded-2xl bg-[#2E101E] text-white border border-[#4D1E34] px-8 py-8 text-center">
          <p className="font-serif text-2xl md:text-3xl font-bold text-[#F3C86A]">
            {STORY_META.epilogueTitle}
          </p>
          <p className="mt-2 text-sm text-[#EED9DF]">
            {STORY_META.epilogueSignature}
          </p>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
