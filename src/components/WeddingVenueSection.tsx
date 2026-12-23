import {useState} from 'react';
import {
  Calendar,
  Check,
  Clock,
  Copy,
  Gift,
  MapPin,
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

const DEFAULT_WEDDING_DETAILS: WeddingDetailsData = {
  dateLabel: 'Saturday, 2nd January, 2027',
  timeLabel: '2:00 PM',
  venueName: 'Fadan Fobur, Jan Kasa, Fobur, Jos East, Plateau State.',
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
    title: 'Snooker',
    dateLabel: 'Monday, 4th January, 2027',
    venue: 'iExplore Arena',
  },
};

export function WeddingVenueSection({onOpenDonation}: WeddingVenueSectionProps) {
  const details = DEFAULT_WEDDING_DETAILS;
  const [copied, setCopied] = useState(false);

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
          <div className="mb-8 text-center sm:text-left">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A5A06]">
              Wedding Invitation · Official Date, Venues &amp; Events
            </p>
          </div>

          {/* Three-Column Ceremonial Tri-Fold Invitation Card */}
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
                  <p className="font-serif text-xl sm:text-2xl font-bold text-[#241118] leading-snug">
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
        </ScrollReveal>
      </div>
    </section>
  );
}
