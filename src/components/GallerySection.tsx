import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Columns3,
  Film,
  GalleryHorizontalEnd,
  LayoutGrid,
  Maximize2,
  X,
} from 'lucide-react';
import {
  GALLERY_PHOTOS,
  GalleryPhoto,
  STUDIO_VIDEO_URL,
} from '../data/storyContent';
import {ScrollReveal} from './ScrollReveal';

type CollectionFilter = 'All' | GalleryPhoto['collection'];
type GalleryViewMode = 'masonry' | 'grid' | 'spotlight';

const FILTERS: CollectionFilter[] = [
  'All',
  'White Grace',
  'Heritage & Gold',
  'Monochrome',
];

const VIEW_MODES: {
  id: GalleryViewMode;
  label: string;
  icon: typeof Columns3;
}[] = [
  {id: 'masonry', label: 'Masonry', icon: Columns3},
  {id: 'grid', label: 'Editorial Grid', icon: LayoutGrid},
  {id: 'spotlight', label: 'Spotlight', icon: GalleryHorizontalEnd},
];

export function GallerySection() {
  const [filter, setFilter] = useState<CollectionFilter>('All');
  const [viewMode, setViewMode] = useState<GalleryViewMode>('masonry');
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isMinimized, setIsMinimized] = useState(false);

  const visiblePhotos =
    filter === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.collection === filter);

  const safeSpotlightIndex =
    visiblePhotos.length > 0 ? spotlightIndex % visiblePhotos.length : 0;
  const activeSpotlightPhoto = visiblePhotos[safeSpotlightIndex] ?? null;

  const selectedPhoto =
    selectedIndex !== null ? visiblePhotos[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, visiblePhotos.length]);

  const handleFilterChange = (nextFilter: CollectionFilter) => {
    setFilter(nextFilter);
    setSpotlightIndex(0);
    setSelectedIndex(null);
  };

  return (
    <section
      id="gallery"
      className="py-16 md:py-22 px-6 border-t border-[#DFB899] bg-[#FBE6D4]"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Velvet Plum Cinema Reel Card */}
        <ScrollReveal>
          <div className="rounded-3xl bg-[#2E101E] text-white border border-[#4D1E34] p-7 sm:p-10 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="p-2 rounded-2xl bg-[#461A2F] border border-[#6B2B49] w-full max-w-[250px]">
                <div className="rounded-xl overflow-hidden bg-black aspect-[9/16] w-full flex items-center justify-center">
                  <video
                    src={STUDIO_VIDEO_URL}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover bg-black"
                  >
                    Your browser does not support video playback.
                  </video>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#F3C86A]">
                <Film className="w-4 h-4" />
                <span>Moments in Motion · Studio Film</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                The Laughter Between Every Frame
              </h2>
              <p className="text-[15.5px] leading-[1.8] text-[#FCEAD9]">
                Before the stillness of every portrait, there is the music, the
                glances, and the effortless joy between us. Press play to revisit
                our studio moments together.
              </p>
              <p className="text-xs font-medium text-[#EED9DF]">
                Safiyanu &amp; Salima · 9:16 Studio Session Reel
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Velvet Plum & Gold Collapsible Portrait Gallery Folio */}
        <ScrollReveal delay={0.08}>
          <div className="mt-12 rounded-3xl border border-[#8A5A06]/55 bg-[#FFFDF9] overflow-hidden shadow-[0_24px_60px_-28px_rgba(46,16,30,0.34)]">
            {/* Velvet Plum & Burnished Gold Folio Header */}
            <div className="bg-gradient-to-r from-[#2E101E] via-[#3B1526] to-[#230B16] text-white px-6 py-5 sm:px-9 sm:py-6 border-b border-[#6B2B49]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F3C86A]">
                  <Camera
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#F3C86A] shrink-0"
                  />
                  <span className="truncate">
                    Pre-Nikkah Gallery · Curated Portraits ·{' '}
                    <span className="tabular-nums">{visiblePhotos.length}</span>{' '}
                    Frames
                  </span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                  Every Season of Us
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setIsMinimized((prev) => !prev)}
                aria-expanded={!isMinimized}
                aria-controls="gallery-folio-body"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#2E101E] bg-[#F3C86A] hover:bg-[#FCE09B] rounded-xl transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
              >
                <span>{isMinimized ? 'Expand Gallery' : 'Minimize'}</span>
                {isMinimized ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronUp className="w-4 h-4" />
                )}
              </button>
            </div>

            <AnimatePresence initial={false}>
              {!isMinimized && (
                <motion.div
                  id="gallery-folio-body"
                  key="gallery-folio-body"
                  initial={{opacity: 0, y: -10}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -10}}
                  transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                >
                  {/* Warm Ivory Controls Strip: View Mode + Collection Filters */}
                  <div className="bg-[#FFF3E8] border-b border-[#E7C8AE] px-6 py-3.5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div
                      role="group"
                      aria-label="Choose gallery layout view"
                      className="flex flex-wrap items-center gap-1.5"
                    >
                      {VIEW_MODES.map((mode) => {
                        const Icon = mode.icon;
                        const isActive = viewMode === mode.id;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() => setViewMode(mode.id)}
                            aria-pressed={isActive}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isActive
                                ? 'bg-[#2E101E] text-[#F7DDA0] border-[#2E101E]'
                                : 'bg-[#FFFDF9] text-[#5D3642] border-[#DFB899] hover:border-[#8A5A06]/60 hover:text-[#241118]'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                            <span>{mode.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div
                      role="group"
                      aria-label="Filter portrait collections"
                      className="flex flex-wrap items-center gap-1.5"
                    >
                      {FILTERS.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => handleFilterChange(item)}
                          aria-pressed={filter === item}
                          className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            filter === item
                              ? 'bg-[#B81D3A] text-white border-[#B81D3A]'
                              : 'bg-[#FFFDF9] text-[#5D3642] border-[#DFB899] hover:border-[#8A5A06]/60 hover:text-[#241118]'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Portrait Gallery Stage */}
                  <div className="p-6 sm:p-8 bg-[#FFFDF9]">
                    {/* VIEW 1: Compact Natural Portrait Grid */}
                    {viewMode === 'masonry' && (
                      <div
                        key={`masonry-${filter}`}
                        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 items-start"
                      >
                        {visiblePhotos.map((photo, index) => (
                          <motion.button
                            key={photo.id}
                            type="button"
                            onClick={() => setSelectedIndex(index)}
                            initial={{opacity: 0, y: 16}}
                            animate={{opacity: 1, y: 0}}
                            transition={{
                              duration: 0.3,
                              delay: (index % 5) * 0.04,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="group w-full text-left rounded-2xl overflow-hidden border border-[#E7C8AE] bg-[#FFF3E8] p-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8A5A06]/70 focus-visible:ring-2 focus-visible:ring-[#B81D3A] cursor-pointer block"
                          >
                            <div
                              className={`relative w-full rounded-xl overflow-hidden bg-[#2E101E] ${
                                index % 2 === 0
                                  ? 'aspect-[3/4]'
                                  : 'aspect-[4/5]'
                              }`}
                            >
                              <img
                                src={photo.src}
                                alt={photo.title}
                                referrerPolicy="no-referrer"
                                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent px-2.5 pt-6 pb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-end text-white">
                                <Maximize2 className="w-3.5 h-3.5 shrink-0 text-[#F3C86A]" />
                              </div>
                            </div>

                            <div className="px-1 pt-2.5 pb-0.5 space-y-0.5">
                              <p className="font-serif text-base font-bold text-[#241118] leading-snug line-clamp-1">
                                {photo.title}
                              </p>
                              <p className="text-[11px] font-medium text-[#8A5A06]">
                                {photo.collection}
                              </p>
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    )}

                    {/* VIEW 2: Editorial Grid */}
                    {viewMode === 'grid' && (
                      <div
                        key={`grid-${filter}`}
                        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
                      >
                        {visiblePhotos.map((photo, index) => (
                          <motion.button
                            key={photo.id}
                            type="button"
                            onClick={() => setSelectedIndex(index)}
                            initial={{opacity: 0, y: 16}}
                            animate={{opacity: 1, y: 0}}
                            transition={{
                              duration: 0.3,
                              delay: (index % 5) * 0.04,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="group text-left rounded-2xl overflow-hidden border border-[#E7C8AE] bg-[#FFF3E8] p-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8A5A06]/70 focus-visible:ring-2 focus-visible:ring-[#B81D3A] cursor-pointer"
                          >
                            <div className="relative w-full rounded-xl overflow-hidden bg-[#2E101E] aspect-[3/4]">
                              <img
                                src={photo.src}
                                alt={photo.title}
                                referrerPolicy="no-referrer"
                                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                            </div>
                            <div className="px-1 pt-2.5 pb-0.5 space-y-0.5">
                              <p className="font-serif text-base font-bold text-[#241118] leading-snug line-clamp-1">
                                {photo.title}
                              </p>
                              <p className="text-[11px] font-medium text-[#8A5A06]">
                                {photo.collection}
                              </p>
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    )}

                    {/* VIEW 3: Spotlight Stage + Filmstrip */}
                    {viewMode === 'spotlight' && activeSpotlightPhoto && (
                      <div className="space-y-5">
                        <div className="rounded-2xl border border-[#6B2B49]/70 bg-gradient-to-br from-[#2E101E] via-[#3B1526] to-[#230B16] text-white p-5 sm:p-8">
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-5 flex justify-center">
                              <div className="relative w-full max-w-[300px] rounded-2xl overflow-hidden bg-[#190710] border border-[#F3C86A]/45 aspect-[3/4]">
                                <AnimatePresence mode="wait">
                                  <motion.img
                                    key={activeSpotlightPhoto.id}
                                    src={activeSpotlightPhoto.src}
                                    alt={activeSpotlightPhoto.title}
                                    referrerPolicy="no-referrer"
                                    initial={{opacity: 0, scale: 0.98}}
                                    animate={{opacity: 1, scale: 1}}
                                    exit={{opacity: 0}}
                                    transition={{duration: 0.25}}
                                    onClick={() =>
                                      setSelectedIndex(safeSpotlightIndex)
                                    }
                                    className="absolute inset-0 w-full h-full object-cover object-top cursor-zoom-in"
                                  />
                                </AnimatePresence>

                                <button
                                  type="button"
                                  onClick={() =>
                                    setSelectedIndex(safeSpotlightIndex)
                                  }
                                  aria-label="Open portrait fullscreen"
                                  className="absolute top-3.5 right-3.5 w-10 h-10 rounded-xl bg-black/60 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                                >
                                  <Maximize2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>

                            <div className="lg:col-span-7 space-y-6">
                              <div className="flex items-center justify-between gap-3 text-xs">
                                <span className="font-semibold uppercase tracking-[0.18em] text-[#F3C86A]">
                                  {activeSpotlightPhoto.collection}
                                </span>
                                <span className="text-[#EED9DF] tabular-nums">
                                  {String(safeSpotlightIndex + 1).padStart(
                                    2,
                                    '0',
                                  )}{' '}
                                  /{' '}
                                  {String(visiblePhotos.length).padStart(
                                    2,
                                    '0',
                                  )}
                                </span>
                              </div>

                              <div className="space-y-3">
                                <h4 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                                  {activeSpotlightPhoto.title}
                                </h4>
                                <p className="text-[15.5px] leading-relaxed text-[#FCEAD9]">
                                  {activeSpotlightPhoto.caption}
                                </p>
                              </div>

                              <div className="pt-4 border-t border-[#6B2B49]/70 flex flex-wrap items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSpotlightIndex(
                                      (safeSpotlightIndex -
                                        1 +
                                        visiblePhotos.length) %
                                        visiblePhotos.length,
                                    )
                                  }
                                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#461A2F] border border-[#6B2B49] rounded-xl hover:bg-[#5B233E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  <ChevronLeft className="w-4 h-4" />
                                  <span>Previous</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    setSpotlightIndex(
                                      (safeSpotlightIndex + 1) %
                                        visiblePhotos.length,
                                    )
                                  }
                                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#2E101E] bg-[#F3C86A] rounded-xl hover:bg-[#FCE09B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  <span>Next Portrait</span>
                                  <ChevronRight className="w-4 h-4" />
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    setSelectedIndex(safeSpotlightIndex)
                                  }
                                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#F3C86A] border border-[#6B2B49] rounded-xl hover:bg-[#461A2F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  <Maximize2 className="w-3.5 h-3.5" />
                                  <span>Fullscreen</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Thumbnail Filmstrip */}
                        <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                          {visiblePhotos.map((photo, idx) => {
                            const isSelected = idx === safeSpotlightIndex;
                            return (
                              <button
                                key={photo.id}
                                type="button"
                                onClick={() => setSpotlightIndex(idx)}
                                aria-label={`View ${photo.title}`}
                                className={`relative shrink-0 w-14 sm:w-16 aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                                  isSelected
                                    ? 'border-[#B81D3A] scale-[1.03] shadow-sm'
                                    : 'border-[#DFB899] opacity-75 hover:opacity-100'
                                }`}
                              >
                                <img
                                  src={photo.src}
                                  alt={photo.title}
                                  referrerPolicy="no-referrer"
                                  className="absolute inset-0 w-full h-full object-cover object-top"
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {selectedPhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 bg-black/94 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            aria-label="Close portrait viewer"
            onClick={() => setSelectedIndex(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            aria-label="Previous portrait"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((prev) =>
                prev === null
                  ? 0
                  : (prev - 1 + visiblePhotos.length) % visiblePhotos.length,
              );
            }}
            className="hidden sm:flex absolute left-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="max-w-3xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.title}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto rounded-xl object-contain"
            />
            <div className="text-center text-white space-y-1">
              <p className="text-xs text-[#F3C86A] tabular-nums">
                {selectedPhoto.collection} ·{' '}
                {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                {String(visiblePhotos.length).padStart(2, '0')}
              </p>
              <p className="font-serif text-2xl">{selectedPhoto.title}</p>
              <p className="text-sm text-white/75">{selectedPhoto.caption}</p>
            </div>

            {/* Mobile Lightbox Navigation Controls */}
            <div className="flex sm:hidden items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + visiblePhotos.length) %
                      visiblePhotos.length,
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-white/15 rounded-xl cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % visiblePhotos.length)
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-white/15 rounded-xl cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next portrait"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((prev) =>
                prev === null ? 0 : (prev + 1) % visiblePhotos.length,
              );
            }}
            className="hidden sm:flex absolute right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
