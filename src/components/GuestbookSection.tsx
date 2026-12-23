import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {BookHeart, Check, ChevronDown, ChevronUp, MessageCircle, PenLine, Send} from 'lucide-react';
import {ScrollReveal} from './ScrollReveal';

export interface GuestbookEntry {
  id: string;
  name: string;
  relation: string;
  message: string;
  createdAt: string;
  likes: number;
  likedByMe?: boolean;
}

const STORAGE_GUESTBOOK_KEY = 'safiyanu_salima_guestbook_v1';
const MAX_MESSAGE_LENGTH = 240;
const WHATSAPP_NUMBER = '2347068180099';

function buildWhatsAppUrl(name: string, relation: string, message: string): string {
  const lines = [
    'Assalamu Alaikum! Congratulatory Message for Safiyanu & Salima',
    '',
    `From: ${name}`,
  ];
  if (relation) {
    lines.push(`Relationship / City: ${relation}`);
  }
  lines.push('', 'Message:', message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function GuestbookSection() {
  const [entries, setEntries] = useState<GuestbookEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_GUESTBOOK_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GuestbookEntry[];
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [isMinimized, setIsMinimized] = useState(false);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_GUESTBOOK_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage errors
    }
  }, [entries]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanMessage) return;

    const now = new Date();
    const formattedDate = now.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const cleanRelation = relation.trim();
    const whatsappUrl = buildWhatsAppUrl(cleanName, cleanRelation, cleanMessage);

    const newEntry: GuestbookEntry = {
      id: `gb-${Date.now()}`,
      name: cleanName,
      relation: cleanRelation,
      message: cleanMessage,
      createdAt: formattedDate,
      likes: 0,
      likedByMe: false,
    };

    setEntries((prev) => [newEntry, ...prev]);
    setLastWhatsAppUrl(whatsappUrl);
    setName('');
    setRelation('');
    setMessage('');
    setSubmittedNotice(true);

    // Trigger anchor navigation directly inside submit gesture (avoids window.open)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="guestbook"
      className="py-16 md:py-22 px-6 border-t border-[#DFB899] bg-[#FBE6D4] text-[#241118]"
    >
      <div className="max-w-[960px] mx-auto">
        <ScrollReveal>
          <div className="rounded-3xl border border-[#8A5A06]/55 bg-[#FFFDF9] overflow-hidden shadow-[0_24px_60px_-28px_rgba(46,16,30,0.34)]">
            {/* Velvet Plum & Burnished Gold Collapsible Folio Header */}
            <div className="bg-gradient-to-r from-[#2E101E] via-[#3B1526] to-[#230B16] text-white px-6 py-5 sm:px-9 sm:py-6 border-b border-[#6B2B49]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F3C86A]">
                  <span className="inline-flex items-center gap-2">
                    <BookHeart
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#F3C86A] shrink-0"
                    />
                    <span>Wedding Wishes · Guestbook</span>
                  </span>
                  {entries.length > 0 && (
                    <>
                      <span aria-hidden="true" className="text-[#8A5A06]">
                        ·
                      </span>
                      <span className="tabular-nums text-[#FCEAD9] normal-case tracking-normal font-medium">
                        {entries.length}{' '}
                        {entries.length === 1 ? 'Note Saved' : 'Notes Saved'}
                      </span>
                    </>
                  )}
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                  Leave a Congratulatory Note
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsMinimized((prev) => !prev)}
                aria-expanded={!isMinimized}
                aria-controls="guestbook-folio-body"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#2E101E] bg-[#F3C86A] hover:bg-[#FCE09B] rounded-xl transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
              >
                <span>{isMinimized ? 'Expand Form' : 'Minimize'}</span>
                {isMinimized ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronUp className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Collapsible Two-Column Keepsake Folio Body */}
            <AnimatePresence initial={false}>
              {!isMinimized && (
                <motion.div
                  id="guestbook-folio-body"
                  key="guestbook-folio-body"
                  initial={{opacity: 0, y: -10}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -10}}
                  transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                  className="grid grid-cols-1 md:grid-cols-12 items-stretch"
                >
                  {/* Left Warm Ivory Keepsake Rail */}
                  <aside className="md:col-span-4 bg-[#FFF3E8] border-b md:border-b-0 md:border-r border-[#E7C8AE] p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="space-y-3">
                      <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#96142D]">
                        <PenLine className="w-3.5 h-3.5 text-[#8A5A06]" />
                        <span>Sign the Guestbook</span>
                      </div>
                      <p className="text-[14.5px] leading-[1.75] text-[#43232D]">
                        Share a brief prayer, blessing, or warm congratulatory
                        message for Safiyanu &amp; Salima. Submitting opens
                        WhatsApp so your note sends directly to the couple.
                      </p>
                    </div>

                    <dl className="divide-y divide-[#DFB899] border-t border-b border-[#DFB899] text-xs">
                      <div className="py-3 flex items-center justify-between gap-3">
                        <dt className="font-semibold uppercase tracking-[0.16em] text-[#8A5A06]">
                          Couple
                        </dt>
                        <dd className="font-medium text-[#241118] text-right">
                          Safiyanu &amp; Salima
                        </dd>
                      </div>
                      <div className="py-3 flex items-center justify-between gap-3">
                        <dt className="font-semibold uppercase tracking-[0.16em] text-[#8A5A06]">
                          Nikkah
                        </dt>
                        <dd className="font-medium text-[#241118] text-right tabular-nums">
                          2nd Jan, 2027
                        </dd>
                      </div>
                      <div className="py-3 flex items-center justify-between gap-3">
                        <dt className="font-semibold uppercase tracking-[0.16em] text-[#8A5A06]">
                          Saved
                        </dt>
                        <dd className="font-medium text-[#241118] text-right tabular-nums">
                          {entries.length}{' '}
                          {entries.length === 1 ? 'Note' : 'Notes'}
                        </dd>
                      </div>
                    </dl>
                  </aside>

                  {/* Right Correspondence Form Sheet */}
                  <form
                    onSubmit={handleSubmit}
                    className="md:col-span-8 bg-[#FFFDF9] p-6 sm:p-8 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="guestbook-name"
                            className="block text-xs font-semibold text-[#43232D]"
                          >
                            Your Name
                          </label>
                          <input
                            id="guestbook-name"
                            type="text"
                            required
                            maxLength={60}
                            placeholder="e.g. Amina Bello"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full rounded-xl border border-[#DFB899] bg-[#FFF3E8]/60 px-4 py-2.5 text-sm text-[#241118] placeholder-[#8C6470] focus:border-[#B81D3A] focus:bg-white focus:outline-none transition-colors"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="guestbook-relation"
                            className="block text-xs font-semibold text-[#43232D]"
                          >
                            Relationship or City (Optional)
                          </label>
                          <input
                            id="guestbook-relation"
                            type="text"
                            maxLength={50}
                            placeholder="e.g. Friend · Jos"
                            value={relation}
                            onChange={(e) => setRelation(e.target.value)}
                            className="w-full rounded-xl border border-[#DFB899] bg-[#FFF3E8]/60 px-4 py-2.5 text-sm text-[#241118] placeholder-[#8C6470] focus:border-[#B81D3A] focus:bg-white focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <label
                            htmlFor="guestbook-message"
                            className="font-semibold text-[#43232D]"
                          >
                            Your Congratulatory Message
                          </label>
                          <span className="text-[#8A5A06] font-medium tabular-nums">
                            {message.length} / {MAX_MESSAGE_LENGTH}
                          </span>
                        </div>
                        <textarea
                          id="guestbook-message"
                          rows={4}
                          required
                          maxLength={MAX_MESSAGE_LENGTH}
                          placeholder="Wishing you both a lifetime of peace, love, and barakah..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full rounded-xl border border-[#DFB899] bg-[#FFF3E8]/60 px-4 py-3 text-sm text-[#241118] placeholder-[#8C6470] focus:border-[#B81D3A] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E7C8AE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1.5 text-xs text-[#5D3642]">
                        <p>
                          {submittedNotice
                            ? 'Opening WhatsApp to deliver your message to +2347068180099.'
                            : `Sends straight to WhatsApp (+2347068180099) · max ${MAX_MESSAGE_LENGTH} characters.`}
                        </p>
                        {submittedNotice && lastWhatsAppUrl && (
                          <a
                            href={lastWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-semibold text-[#96142D] hover:text-[#B81D3A] underline underline-offset-4"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Tap here if WhatsApp didn’t open</span>
                          </a>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#B81D3A] rounded-xl hover:bg-[#96142D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {submittedNotice ? (
                          <Check className="w-4 h-4 text-[#F3C86A]" />
                        ) : (
                          <Send className="w-3.5 h-3.5" />
                        )}
                        <span>Send via WhatsApp</span>
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
