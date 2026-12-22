import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {Check, ChevronDown, ChevronUp, Heart, Sparkles} from 'lucide-react';
import {ScrollReveal} from './ScrollReveal';

type PrayerGroup = 'all' | 'couple';

interface PrayerItem {
  id: string;
  category: 'couple' | 'family';
  categoryLabel: string;
  title: string;
  reference: string;
  arabic?: string;
  transliteration?: string;
  text: string;
  baseAmeen: number;
}

const STORAGE_AMEEN_KEY = 'safiyanu_salima_dua_ameen_v1';

const FEATURED_SUNNAH_DUA = {
  eyebrow: 'The Prophetic Blessing for the Couple',
  arabic:
    'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
  transliteration:
    'Bārakallāhu laka wa bāraka ‘alayka wa jama‘a baynakumā fī khayr',
  translation:
    'May Allah bless you, shower His blessings upon you both, and unite you together in goodness.',
  source: 'Sunan Abi Dawud · Traditional Nikkah Blessing',
};

const PRAYER_ITEMS: PrayerItem[] = [
  {
    id: 'dua-barakah',
    category: 'couple',
    categoryLabel: 'For Safiyanu & Salima',
    title: 'Barakah in Rizq & Protection',
    reference: 'Nikkah Prayer',
    text: 'May Allah open doors of halal provision, wisdom, and steady growth for Safiyanu and Salima. Protect their bond from envy, misunderstanding, and harm, and keep their hearts united in forgiveness and trust.',
    baseAmeen: 19,
  },
  {
    id: 'dua-parents',
    category: 'family',
    categoryLabel: 'For Both Families',
    title: 'Honor & Reward for Our Parents',
    reference: 'Surah Al-Isra · 17:24',
    arabic: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    transliteration: 'Rabbir-ḥamhumā kamā rabbayānī ṣaghīrā',
    text: 'My Lord, have mercy upon the parents of both Safiyanu and Salima just as they nurtured them with love and sacrifice. Grant them long life in good health, peace of mind, and immense reward in both worlds.',
    baseAmeen: 31,
  },
  {
    id: 'dua-family-unity',
    category: 'family',
    categoryLabel: 'For Both Families',
    title: 'Lasting Unity Between Families',
    reference: 'Family Blessing',
    text: 'Ya Allah, strengthen the bond between the Abubakar and Arin families. Let this union bring deeper kinship, mutual respect, shared laughter, and lasting joy across every generation to come.',
    baseAmeen: 22,
  },
  {
    id: 'dua-friends',
    category: 'family',
    categoryLabel: 'For Friends & Guests',
    title: 'Safe Travels & Joy for Friends',
    reference: 'Traveler & Guest Prayer',
    text: 'To every friend, sibling, mentor, and loved one celebrating with us — in Fadan Fobur, across Jos, or in spirit from afar — may Allah grant you safe journeys, answer your secret prayers, and fill your own homes with light and barakah.',
    baseAmeen: 26,
  },
];

const FILTERS: {id: PrayerGroup; label: string}[] = [
  {id: 'all', label: 'All Duas'},
  {id: 'couple', label: 'For the Couple'},
];

export function DuaPrayersSection() {
  const [filter, setFilter] = useState<PrayerGroup>('all');
  const [isMinimized, setIsMinimized] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'dua-barakah': true,
    'dua-parents': true,
  });
  const [ameenMap, setAmeenMap] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_AMEEN_KEY);
      if (saved) {
        return JSON.parse(saved) as Record<string, boolean>;
      }
    } catch {
      // Ignore storage errors
    }
    return {};
  });
  const [allNotice, setAllNotice] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_AMEEN_KEY, JSON.stringify(ameenMap));
    } catch {
      // Ignore storage errors
    }
  }, [ameenMap]);

  const visiblePrayers =
    filter === 'all'
      ? PRAYER_ITEMS
      : PRAYER_ITEMS.filter((item) => item.category === filter);

  const toggleAmeen = (id: string) => {
    setAmeenMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const togglePrayerExpanded = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const allVisibleExpanded =
    visiblePrayers.length > 0 &&
    visiblePrayers.every((item) => Boolean(expandedIds[item.id]));

  const handleToggleAllRows = () => {
    if (allVisibleExpanded) {
      const next = {...expandedIds};
      visiblePrayers.forEach((item) => {
        next[item.id] = false;
      });
      setExpandedIds(next);
    } else {
      const next = {...expandedIds};
      visiblePrayers.forEach((item) => {
        next[item.id] = true;
      });
      setExpandedIds(next);
    }
  };

  const handleSayAmeenAll = () => {
    const updated: Record<string, boolean> = {...ameenMap};
    PRAYER_ITEMS.forEach((item) => {
      updated[item.id] = true;
    });
    setAmeenMap(updated);
    setAllNotice(true);
    window.setTimeout(() => setAllNotice(false), 2600);
  };

  const allAccepted = PRAYER_ITEMS.every((item) => Boolean(ameenMap[item.id]));

  return (
    <section
      id="duas"
      className="py-16 md:py-22 px-6 border-t border-[#DFB899] bg-[#FFF3E8] text-[#241118]"
    >
      <div className="max-w-[1100px] mx-auto space-y-8">
        {/* Section Heading */}
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#96142D]">
              <Sparkles className="w-4 h-4 text-[#8A5A06]" />
              <span>Duas &amp; Prayers · Blessings in Abundance</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#241118] leading-tight">
              Prayers for the Couple, Family &amp; Friends
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#5D3642]">
              A quiet space to lift hands for Safiyanu &amp; Salima, their
              parents, both families, and every dear friend honoring their
              union.
            </p>
          </div>
        </ScrollReveal>

        {/* Collapsible Velvet Plum & Gold Prayer Folio */}
        <ScrollReveal delay={0.06}>
          <div className="rounded-3xl border border-[#8A5A06]/55 bg-[#FFFDF9] overflow-hidden shadow-[0_24px_55px_-26px_rgba(46,16,30,0.34)]">
            {/* Velvet Plum Header Bar (Always Visible, Minimizes / Expands Whole Section) */}
            <div className="bg-gradient-to-r from-[#2E101E] via-[#3B1526] to-[#230B16] text-white px-6 py-5 sm:px-8 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F3C86A]">
                  <span>{FEATURED_SUNNAH_DUA.eyebrow}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-[#FCEAD9] normal-case tracking-normal font-medium">
                    {PRAYER_ITEMS.length} Prayers
                  </span>
                </div>
                <p
                  dir="rtl"
                  lang="ar"
                  className="text-xl sm:text-2xl font-semibold text-[#F7DDA0] leading-[1.8] text-left"
                >
                  {FEATURED_SUNNAH_DUA.arabic}
                </p>
                {isMinimized && (
                  <p className="text-xs text-[#EED9DF]">
                    Duas minimized — tap Expand Duas to read all prayers and say
                    Ameen.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleSayAmeenAll}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#B81D3A] rounded-xl hover:bg-[#96142D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {allNotice || allAccepted ? (
                    <Check className="w-3.5 h-3.5 text-[#F3C86A]" />
                  ) : (
                    <Heart className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {allNotice
                      ? 'Ameen to Every Dua'
                      : allAccepted
                        ? 'Ameen Said'
                        : 'Say Ameen to All'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsMinimized((prev) => !prev)}
                  aria-expanded={!isMinimized}
                  aria-controls="duas-folio-body"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#2E101E] bg-[#F3C86A] hover:bg-[#FCE09B] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{isMinimized ? 'Expand Duas' : 'Minimize'}</span>
                  {isMinimized ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronUp className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Collapsible Folio Body */}
            <AnimatePresence initial={false}>
              {!isMinimized && (
                <motion.div
                  id="duas-folio-body"
                  key="duas-body"
                  initial={{opacity: 0, y: -8}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -8}}
                  transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                >
                  {/* Sunnah Blessing Translation Strip */}
                  <div className="px-6 py-5 sm:px-8 bg-[#FBE6D4]/60 border-b border-[#DFB899] flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1 max-w-2xl">
                      <p className="font-serif italic text-lg sm:text-xl text-[#241118] font-semibold">
                        “{FEATURED_SUNNAH_DUA.transliteration}”
                      </p>
                      <p className="text-sm leading-relaxed text-[#43232D]">
                        {FEATURED_SUNNAH_DUA.translation}
                      </p>
                    </div>
                    <p className="text-xs font-medium text-[#8A5A06] shrink-0">
                      {FEATURED_SUNNAH_DUA.source}
                    </p>
                  </div>

                  {/* Filter Tabs & Expand/Collapse All Toolbar */}
                  <div className="px-6 py-4 sm:px-8 bg-[#FFF3E8] border-b border-[#E7C8AE] flex flex-wrap items-center justify-between gap-4">
                    <div
                      role="tablist"
                      aria-label="Filter duas and prayers"
                      className="flex flex-wrap items-center gap-1 p-1 bg-[#FBE6D4] border border-[#DFB899] rounded-xl"
                    >
                      {FILTERS.map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={filter === tab.id}
                          onClick={() => setFilter(tab.id)}
                          className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            filter === tab.id
                              ? 'bg-[#2E101E] text-white'
                              : 'text-[#5D3642] hover:text-[#241118]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleToggleAllRows}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#241118] bg-[#FBE6D4]/70 hover:bg-[#F5D7BE] border border-[#DFB899] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {allVisibleExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5 text-[#96142D]" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 text-[#96142D]" />
                      )}
                      <span>
                        {allVisibleExpanded ? 'Collapse All' : 'Expand All'}
                      </span>
                    </button>
                  </div>

                  {/* Expandable Numbered Prayer Rows */}
                  <div className="divide-y divide-[#E7C8AE] bg-[#FFFDF9]">
                    {visiblePrayers.map((item, idx) => {
                      const isRowOpen = Boolean(expandedIds[item.id]);
                      const saidAmeen = Boolean(ameenMap[item.id]);
                      const count = item.baseAmeen + (saidAmeen ? 1 : 0);

                      return (
                        <article
                          key={item.id}
                          className="transition-colors hover:bg-[#FFF3E8]/55"
                        >
                          {/* Row Header (Clickable Accordion Toggle) */}
                          <div className="px-6 py-4 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <button
                              type="button"
                              onClick={() => togglePrayerExpanded(item.id)}
                              aria-expanded={isRowOpen}
                              className="flex items-start sm:items-center gap-4 text-left flex-1 min-w-0 cursor-pointer"
                            >
                              <span className="font-serif text-xl font-bold text-[#B81D3A] tabular-nums shrink-0 pt-0.5 sm:pt-0">
                                0{idx + 1}.
                              </span>

                              <div className="min-w-0 space-y-0.5">
                                <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-[#8A5A06]">
                                  <span className="font-semibold uppercase tracking-[0.14em] text-[#96142D]">
                                    {item.categoryLabel}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>{item.reference}</span>
                                </div>
                                <h3 className="font-serif text-2xl font-bold text-[#241118] leading-snug">
                                  {item.title}
                                </h3>
                              </div>
                            </button>

                            <div className="flex items-center gap-2.5 pl-9 sm:pl-0 shrink-0">
                              <button
                                type="button"
                                onClick={() => toggleAmeen(item.id)}
                                aria-pressed={saidAmeen}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                  saidAmeen
                                    ? 'bg-[#2E101E] text-[#F3C86A] border-[#2E101E]'
                                    : 'bg-[#FFF3E8] text-[#241118] border-[#DFB899] hover:border-[#B81D3A]'
                                }`}
                              >
                                <Heart
                                  className={`w-3.5 h-3.5 ${
                                    saidAmeen
                                      ? 'fill-[#F48397] text-[#F48397]'
                                      : 'text-[#B81D3A]'
                                  }`}
                                />
                                <span className="tabular-nums">
                                  {saidAmeen ? 'Ameen Said' : 'Ameen'} · {count}
                                </span>
                              </button>

                              <button
                                type="button"
                                onClick={() => togglePrayerExpanded(item.id)}
                                aria-expanded={isRowOpen}
                                aria-label={
                                  isRowOpen
                                    ? `Minimize prayer: ${item.title}`
                                    : `Expand prayer: ${item.title}`
                                }
                                className="w-8 h-8 rounded-lg border border-[#DFB899] bg-[#FBE6D4]/55 hover:bg-[#F5D7BE] text-[#241118] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                              >
                                {isRowOpen ? (
                                  <ChevronUp className="w-4 h-4" />
                                ) : (
                                  <ChevronDown className="w-4 h-4" />
                                )}
                              </button>
                            </div>
                          </div>

                          {/* Expandable Prayer Body */}
                          <AnimatePresence initial={false}>
                            {isRowOpen && (
                              <motion.div
                                initial={{opacity: 0, y: -6}}
                                animate={{opacity: 1, y: 0}}
                                exit={{opacity: 0, y: -6}}
                                transition={{duration: 0.18}}
                                className="px-6 pb-6 sm:pl-[4.75rem] sm:pr-8 space-y-3"
                              >
                                {item.arabic && (
                                  <div className="py-3 px-4 rounded-xl bg-[#FBE6D4]/50 border border-[#E7C8AE] space-y-1">
                                    <p
                                      dir="rtl"
                                      lang="ar"
                                      className="text-xl text-[#2E101E] leading-[1.9] text-right"
                                    >
                                      {item.arabic}
                                    </p>
                                    {item.transliteration && (
                                      <p className="font-serif italic text-xs text-[#5D3642]">
                                        {item.transliteration}
                                      </p>
                                    )}
                                  </div>
                                )}

                                <p className="text-[15px] leading-[1.82] text-[#3B1E28] max-w-3xl">
                                  {item.text}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </article>
                      );
                    })}
                  </div>

                  {/* Closing Shared Prayer Footer */}
                  <div className="px-6 py-5 sm:px-8 bg-[#FBE6D4]/45 border-t border-[#E7C8AE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="font-serif italic text-lg text-[#5D3642]">
                      “Ameen, Ya Rabbal ‘Alamin — may every prayer return
                      multiplied in goodness to you and your loved ones.”
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsMinimized(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#5D3642] hover:text-[#241118] border border-[#DFB899] bg-[#FFF3E8] rounded-xl transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                      <span>Minimize Duas</span>
                    </button>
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
