import {useEffect, useState} from 'react';
import {
  Calendar,
  Check,
  Clock,
  Copy,
  Gift,
  MapPin,
  Pencil,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {ScrollReveal} from './ScrollReveal';

interface WeddingVenueSectionProps {
  onOpenDonation: () => void;
}

interface WeddingEventItem {
  title: string;
  dateLabel: string;
  venue: string;
}

interface WeddingDetailsData {
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  invitationLine: string;
  dressCode: string;
  dressCodeNote: string;
  snookerEvent: WeddingEventItem;
  arenaEvent: WeddingEventItem;
}

const STORAGE_VENUE_KEY = 'safiyanu_salima_wedding_venue_v3';
const LEGACY_STORAGE_VENUE_KEY = 'safiyanu_salima_wedding_venue_v2';

const DEFAULT_WEDDING_DETAILS: WeddingDetailsData = {
  dateLabel: 'Saturday, 2nd January, 2027',
  timeLabel: '2:00 PM',
  venueName: 'Fadan Fobur, Jan Kasa',
  invitationLine:
    'You are cordially invited to witness our union as we celebrate together.',
  dressCode: 'Pure White',
  dressCodeNote:
    'Looking good is the major event to make my day special — please honor us dressed in your finest Pure White.',
  snookerEvent: {
    title: 'Snooker',
    dateLabel: 'Sunday, 3rd January, 2027',
    venue: 'E3, Bauchi Road, Jos',
  },
  arenaEvent: {
    title: 'Wedding Celebration',
    dateLabel: 'January 2027',
    venue: 'iExplore Arena',
  },
};

export function WeddingVenueSection({onOpenDonation}: WeddingVenueSectionProps) {
  const [details, setDetails] = useState<WeddingDetailsData>(() => {
    try {
      const savedV3 = localStorage.getItem(STORAGE_VENUE_KEY);
      if (savedV3) {
        const parsed = JSON.parse(savedV3) as Partial<WeddingDetailsData>;
        return {
          ...DEFAULT_WEDDING_DETAILS,
          ...parsed,
          dressCode: parsed.dressCode || DEFAULT_WEDDING_DETAILS.dressCode,
          dressCodeNote:
            parsed.dressCodeNote || DEFAULT_WEDDING_DETAILS.dressCodeNote,
          snookerEvent: {
            ...DEFAULT_WEDDING_DETAILS.snookerEvent,
            ...(parsed.snookerEvent ?? {}),
          },
          arenaEvent: {
            ...DEFAULT_WEDDING_DETAILS.arenaEvent,
            ...(parsed.arenaEvent ?? {}),
          },
        };
      }

      const savedV2 = localStorage.getItem(LEGACY_STORAGE_VENUE_KEY);
      if (savedV2) {
        const parsedV2 = JSON.parse(savedV2) as Partial<WeddingDetailsData>;
        return {
          ...DEFAULT_WEDDING_DETAILS,
          ...parsedV2,
          dressCode: parsedV2.dressCode || DEFAULT_WEDDING_DETAILS.dressCode,
          dressCodeNote:
            parsedV2.dressCodeNote || DEFAULT_WEDDING_DETAILS.dressCodeNote,
          snookerEvent: DEFAULT_WEDDING_DETAILS.snookerEvent,
          arenaEvent: DEFAULT_WEDDING_DETAILS.arenaEvent,
        };
      }
      return DEFAULT_WEDDING_DETAILS;
    } catch {
      return DEFAULT_WEDDING_DETAILS;
    }
  });

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<WeddingDetailsData>(details);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_VENUE_KEY, JSON.stringify(details));
    } catch {
      // Ignore storage errors
    }
  }, [details]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setDetails(draft);
    setIsEditing(false);
  };

  const fullInviteSummary = `Safiyanu & Salima — Wedding Invitation\nNikkah Date: ${details.dateLabel}\nTime: ${details.timeLabel}\nMain Venue: ${details.venueName}\nWedding Outfit Color: ${details.dressCode}\n${details.dressCodeNote}\n\nWedding Events:\n- ${details.snookerEvent.title}: ${details.snookerEvent.dateLabel} · Venue: ${details.snookerEvent.venue}\n- ${details.arenaEvent.title}: ${details.arenaEvent.dateLabel} · Venue: ${details.arenaEvent.venue}\n\n${details.invitationLine}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullInviteSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <section
      id="venue"
      className="py-14 md:py-18 px-6 border-t border-[#DFB899] bg-[#F5D7BE]"
    >
      <div className="max-w-[1040px] mx-auto">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A5A06]">
              Wedding Invitation · Official Date, Venues &amp; Events
            </p>

            <button
              type="button"
              onClick={() => {
                setDraft(details);
                setIsEditing((prev) => !prev);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#241118] bg-[#FFF3E8] border border-[#DFB899] rounded-xl hover:bg-[#F5D7BE] transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5 text-[#B81D3A]" />
              <span>
                {isEditing ? 'Close Editor' : 'Edit Invitation Details'}
              </span>
            </button>
          </div>

          {isEditing ? (
            <form
              onSubmit={handleSave}
              className="bg-[#FFF3E8] border border-[#DFB899] rounded-2xl p-7 sm:p-10 space-y-6"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#E7C8AE] pb-4">
                <h3 className="font-serif text-2xl font-bold text-[#241118]">
                  Update Wedding Date, Venues &amp; Events
                </h3>
                <span className="text-xs text-[#5D3642]">
                  Saved automatically on this device
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="wedding-date"
                    className="block text-xs font-medium text-[#5D3642]"
                  >
                    Wedding Date
                  </label>
                  <input
                    id="wedding-date"
                    type="text"
                    required
                    value={draft.dateLabel}
                    onChange={(e) =>
                      setDraft({...draft, dateLabel: e.target.value})
                    }
                    className="w-full rounded-xl border border-[#DFB899] bg-[#FBE6D4]/50 px-4 py-2.5 text-sm text-[#241118] focus:border-[#B81D3A] focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="wedding-time"
                    className="block text-xs font-medium text-[#5D3642]"
                  >
                    Time
                  </label>
                  <input
                    id="wedding-time"
                    type="text"
                    required
                    value={draft.timeLabel}
                    onChange={(e) =>
                      setDraft({...draft, timeLabel: e.target.value})
                    }
                    className="w-full rounded-xl border border-[#DFB899] bg-[#FBE6D4]/50 px-4 py-2.5 text-sm text-[#241118] focus:border-[#B81D3A] focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label
                    htmlFor="wedding-venue"
                    className="block text-xs font-medium text-[#5D3642]"
                  >
                    Main Nikkah Venue Address
                  </label>
                  <input
                    id="wedding-venue"
                    type="text"
                    required
                    value={draft.venueName}
                    onChange={(e) =>
                      setDraft({...draft, venueName: e.target.value})
                    }
                    className="w-full rounded-xl border border-[#DFB899] bg-[#FBE6D4]/50 px-4 py-2.5 text-sm text-[#241118] focus:border-[#B81D3A] focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label
                    htmlFor="wedding-invite-line"
                    className="block text-xs font-medium text-[#5D3642]"
                  >
                    Invitation Note
                  </label>
                  <textarea
                    id="wedding-invite-line"
                    rows={2}
                    required
                    value={draft.invitationLine}
                    onChange={(e) =>
                      setDraft({...draft, invitationLine: e.target.value})
                    }
                    className="w-full rounded-xl border border-[#DFB899] bg-[#FBE6D4]/50 px-4 py-2.5 text-sm text-[#241118] focus:border-[#B81D3A] focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="wedding-dress-code"
                    className="block text-xs font-medium text-[#5D3642]"
                  >
                    Wedding Outfit Color
                  </label>
                  <input
                    id="wedding-dress-code"
                    type="text"
                    required
                    value={draft.dressCode}
                    onChange={(e) =>
                      setDraft({...draft, dressCode: e.target.value})
                    }
                    className="w-full rounded-xl border border-[#DFB899] bg-[#FBE6D4]/50 px-4 py-2.5 text-sm text-[#241118] focus:border-[#B81D3A] focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="wedding-dress-note"
                    className="block text-xs font-medium text-[#5D3642]"
                  >
                    Outfit &amp; Style Highlight
                  </label>
                  <input
                    id="wedding-dress-note"
                    type="text"
                    required
                    value={draft.dressCodeNote}
                    onChange={(e) =>
                      setDraft({...draft, dressCodeNote: e.target.value})
                    }
                    className="w-full rounded-xl border border-[#DFB899] bg-[#FBE6D4]/50 px-4 py-2.5 text-sm text-[#241118] focus:border-[#B81D3A] focus:outline-none"
                  />
                </div>

                {/* Wedding Events Inputs */}
                <div className="md:col-span-2 pt-4 border-t border-[#E7C8AE] grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#96142D]">
                      Wedding Event 1 · Snooker
                    </p>
                    <div className="space-y-2">
                      <label
                        htmlFor="snooker-date"
                        className="block text-xs font-medium text-[#5D3642]"
                      >
                        Date
                      </label>
                      <input
                        id="snooker-date"
                        type="text"
                        required
                        value={draft.snookerEvent.dateLabel}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            snookerEvent: {
                              ...draft.snookerEvent,
                              dateLabel: e.target.value,
                            },
                          })
                        }
                        className="w-full rounded-xl border border-[#DFB899] bg-[#FBE6D4]/50 px-4 py-2.5 text-sm text-[#241118] focus:border-[#B81D3A] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="snooker-venue"
                        className="block text-xs font-medium text-[#5D3642]"
                      >
                        Venue
                      </label>
                      <input
                        id="snooker-venue"
                        type="text"
                        required
                        value={draft.snookerEvent.venue}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            snookerEvent: {
                              ...draft.snookerEvent,
                              venue: e.target.value,
                            },
                          })
                        }
                        className="w-full rounded-xl border border-[#DFB899] bg-[#FBE6D4]/50 px-4 py-2.5 text-sm text-[#241118] focus:border-[#B81D3A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#8A5A06]">
                      Wedding Event 2 · Arena Venue
                    </p>
                    <div className="space-y-2">
                      <label
                        htmlFor="arena-title"
                        className="block text-xs font-medium text-[#5D3642]"
                      >
                        Event Title
                      </label>
                      <input
                        id="arena-title"
                        type="text"
                        required
                        value={draft.arenaEvent.title}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            arenaEvent: {
                              ...draft.arenaEvent,
                              title: e.target.value,
                            },
                          })
                        }
                        className="w-full rounded-xl border border-[#DFB899] bg-[#FBE6D4]/50 px-4 py-2.5 text-sm text-[#241118] focus:border-[#B81D3A] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="arena-venue"
                        className="block text-xs font-medium text-[#5D3642]"
                      >
                        Venue
                      </label>
                      <input
                        id="arena-venue"
                        type="text"
                        required
                        value={draft.arenaEvent.venue}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            arenaEvent: {
                              ...draft.arenaEvent,
                              venue: e.target.value,
                            },
                          })
                        }
                        className="w-full rounded-xl border border-[#DFB899] bg-[#FBE6D4]/50 px-4 py-2.5 text-sm text-[#241118] focus:border-[#B81D3A] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="arena-date"
                        className="block text-xs font-medium text-[#5D3642]"
                      >
                        Date / Timing
                      </label>
                      <input
                        id="arena-date"
                        type="text"
                        required
                        value={draft.arenaEvent.dateLabel}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            arenaEvent: {
                              ...draft.arenaEvent,
                              dateLabel: e.target.value,
                            },
                          })
                        }
                        className="w-full rounded-xl border border-[#DFB899] bg-[#FBE6D4]/50 px-4 py-2.5 text-sm text-[#241118] focus:border-[#B81D3A] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E7C8AE] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2.5 text-xs font-medium text-[#5D3642] hover:text-[#241118] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#B81D3A] rounded-xl hover:bg-[#96142D] transition-colors cursor-pointer"
                >
                  Save Wedding Details
                </button>
              </div>
            </form>
          ) : (
            /* Three-Column Ceremonial Tri-Fold Invitation Card */
            <div className="rounded-3xl border border-[#DFB899] overflow-hidden bg-[#FFF3E8] shadow-sm">
              {/* Velvet Plum Crest Header */}
              <div className="bg-[#2E101E] text-white px-7 py-8 sm:px-10 text-center space-y-2.5 border-b border-[#4D1E34]">
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#F3C86A] tabular-nums">
                  Nikkah Invitation · 02·01·2027
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                  Safiyanu Abubakar &amp; Salima Saleh Arin
                </h2>
                <p className="font-serif italic text-lg text-[#FCEAD9] max-w-2xl mx-auto">
                  “{details.invitationLine}”
                </p>
              </div>

              {/* Three-Column Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DFB899] text-center">
                <div className="p-6 sm:p-8 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8A5A06]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Date</span>
                  </div>
                  <p className="font-serif text-2xl font-bold text-[#241118] tabular-nums">
                    {details.dateLabel}
                  </p>
                </div>

                <div className="p-6 sm:p-8 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#96142D]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Time</span>
                  </div>
                  <p className="font-serif text-2xl font-bold text-[#241118] tabular-nums">
                    {details.timeLabel}
                  </p>
                </div>

                <div className="p-6 sm:p-8 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8A5A06]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Venue</span>
                  </div>
                  <p className="font-serif text-2xl font-bold text-[#241118]">
                    {details.venueName}
                  </p>
                </div>
              </div>

              {/* Wedding Events Band: Snooker at E3 Bauchi Road Jos (3rd Jan) & iExplore Arena */}
              <div className="border-t border-[#DFB899] bg-[#FBE6D4]/45">
                <div className="px-6 pt-5 pb-3 sm:px-10 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#96142D]">
                    <Trophy className="w-3.5 h-3.5 text-[#8A5A06]" />
                    <span>Wedding Events · Jos Lineup</span>
                  </div>
                  <span className="text-xs text-[#5D3642] tabular-nums">
                    2 Featured Venues
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#DFB899] border-t border-[#E7C8AE]">
                  {/* Event 1: Snooker at E3 Bauchi Road Jos */}
                  <div className="p-6 sm:px-10 sm:py-7 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A5A06] font-semibold tabular-nums">
                        <span>{details.snookerEvent.dateLabel}</span>
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-[#241118]">
                        {details.snookerEvent.title}
                      </h3>
                      <p className="inline-flex items-center gap-1.5 text-sm text-[#43232D]">
                        <MapPin className="w-4 h-4 text-[#B81D3A] shrink-0" />
                        <span>Venue: {details.snookerEvent.venue}</span>
                      </p>
                    </div>

                    <div>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          details.snookerEvent.venue,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B81D3A] hover:text-[#96142D] underline underline-offset-4 whitespace-nowrap shrink-0"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Directions to E3, Bauchi Road</span>
                      </a>
                    </div>
                  </div>

                  {/* Event 2: iExplore Arena */}
                  <div className="p-6 sm:px-10 sm:py-7 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A5A06] font-semibold tabular-nums">
                        <span>{details.arenaEvent.dateLabel}</span>
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-[#241118]">
                        {details.arenaEvent.title}
                      </h3>
                      <p className="inline-flex items-center gap-1.5 text-sm text-[#43232D]">
                        <MapPin className="w-4 h-4 text-[#B81D3A] shrink-0" />
                        <span>Venue: {details.arenaEvent.venue}</span>
                      </p>
                    </div>

                    <div>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          `${details.arenaEvent.venue} Jos`,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B81D3A] hover:text-[#96142D] underline underline-offset-4 whitespace-nowrap shrink-0"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Directions to iExplore Arena</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Wedding Outfit Color & Looking Good Highlight */}
              <div className="px-6 py-7 sm:px-10 border-t border-[#DFB899] bg-white/75 flex flex-col sm:flex-row items-center justify-center gap-5 text-center sm:text-left">
                <div
                  aria-hidden="true"
                  className="w-14 h-14 rounded-2xl bg-white border-2 border-[#D4A742] shadow-sm flex items-center justify-center shrink-0"
                >
                  <Sparkles className="w-6 h-6 text-[#8A5A06]" />
                </div>

                <div className="space-y-1 max-w-xl">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#96142D]">
                      Wedding Outfit Color
                    </span>
                    <span aria-hidden="true" className="text-[#8A5A06]">
                      ·
                    </span>
                    <span className="font-serif text-2xl font-bold text-[#241118]">
                      {details.dressCode}
                    </span>
                  </div>
                  <p className="font-serif italic text-lg text-[#43232D] leading-snug">
                    “{details.dressCodeNote}”
                  </p>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="px-6 py-5 bg-[#F5D7BE]/65 border-t border-[#DFB899] flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-[#241118] bg-[#FFF3E8] border border-[#DFB899] rounded-xl hover:bg-[#FBE6D4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#96142D]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? 'Details Copied' : 'Copy Invitation'}</span>
                </button>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    details.venueName,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#B81D3A] rounded-xl hover:bg-[#96142D] transition-colors whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Open Venue in Maps</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenDonation}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#2E101E] bg-[#F7DDA0] border border-[#D4A742] rounded-xl hover:bg-[#FFE8B4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Gift className="w-3.5 h-3.5 text-[#96142D]" />
                  <span>Donate / Wedding Gift</span>
                </button>
              </div>
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
