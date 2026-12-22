import {useEffect, useState} from 'react';
import {Check, Copy, Gift, Heart, X} from 'lucide-react';

export const DONATION_DETAILS = {
  accountName: 'SAFIYANU ABUBAKAR',
  bankName: 'ECOBANK',
  accountNumber: '1230190689',
} as const;

async function copyToClipboardSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DonationModal({isOpen, onClose}: DonationModalProps) {
  const [copiedAccount, setCopiedAccount] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyAccount = async () => {
    const ok = await copyToClipboardSafe(DONATION_DETAILS.accountNumber);
    if (ok) {
      setCopiedAccount(true);
      window.setTimeout(() => setCopiedAccount(false), 2200);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="donation-modal-title"
      className="fixed inset-0 z-50 bg-[#1B0710]/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-[#DFB899] bg-[#FFF3E8] text-[#241118] shadow-[0_24px_60px_-15px_rgba(46,16,30,0.45)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Velvet Plum Header Strip */}
        <div className="bg-[#2E101E] text-white px-6 py-5 flex items-start justify-between gap-4 border-b border-[#4D1E34]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F3C86A]">
              <Gift className="w-3.5 h-3.5" />
              <span>Wedding Gift · Donation</span>
            </div>
            <h2
              id="donation-modal-title"
              className="mt-1 font-serif text-2xl font-semibold text-white"
            >
              Support Our Union
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close donation details"
            className="w-8 h-8 rounded-lg bg-[#461A2F] hover:bg-[#5B233E] text-[#FCEAD9] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Account Details Body */}
        <div className="p-6 space-y-5">
          <p className="text-xs leading-relaxed text-[#5D3642]">
            Your prayers and presence on 2nd January, 2027 mean the world to us.
            If you wish to bless us with a wedding gift, kindly use the
            ECOBANK account details below.
          </p>

          <dl className="rounded-xl border border-[#DFB899] bg-[#FBE6D4]/70 divide-y divide-[#DFB899]">
            <div className="px-4 py-3 flex items-center justify-between gap-4">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#5D3642]">
                Account Name
              </dt>
              <dd className="text-sm font-semibold text-[#241118] text-right">
                {DONATION_DETAILS.accountName}
              </dd>
            </div>

            <div className="px-4 py-3 flex items-center justify-between gap-4">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#5D3642]">
                Bank Name
              </dt>
              <dd className="text-sm font-semibold text-[#8A5A06] text-right">
                {DONATION_DETAILS.bankName}
              </dd>
            </div>

            <div className="px-4 py-3.5 flex items-center justify-between gap-4">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#5D3642]">
                Account Number
              </dt>
              <dd className="font-serif text-2xl font-bold tracking-wider text-[#96142D] tabular-nums">
                {DONATION_DETAILS.accountNumber}
              </dd>
            </div>
          </dl>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleCopyAccount}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#B81D3A] rounded-lg hover:bg-[#96142D] transition-colors whitespace-nowrap cursor-pointer"
            >
              {copiedAccount ? (
                <Check className="w-4 h-4 text-[#F3C86A]" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span>
                {copiedAccount
                  ? `Copied ${DONATION_DETAILS.accountNumber}`
                  : 'Copy Account Number'}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-medium text-[#241118] bg-[#FBE6D4] border border-[#DFB899] rounded-lg hover:bg-[#F5D7BE] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#5D3642] pt-1">
            <Heart className="w-3 h-3 text-[#B81D3A] fill-[#B81D3A]" />
            <span>Jazakumullahu Khairan · Safiyanu &amp; Salima</span>
          </p>
        </div>
      </div>
    </div>
  );
}
