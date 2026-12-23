import {useEffect, useRef, useState} from 'react';
import {ShieldCheck} from 'lucide-react';

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return target.isContentEditable;
}

export function ContentProtection() {
  const [notice, setNotice] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const showNotice = (msg: string) => {
      setNotice(msg);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setNotice(null);
      }, 2200);
    };

    const handleContextMenu = (e: MouseEvent) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
      showNotice('Content is protected · © Safiyanu & Salima');
    };

    const handleCopyOrCut = (e: ClipboardEvent) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
      showNotice('Copying is disabled · © Safiyanu & Salima');
    };

    const handleDragStart = (e: DragEvent) => {
      if (isEditableTarget(e.target)) return;
      const target = e.target;
      if (
        target instanceof HTMLImageElement ||
        target instanceof HTMLVideoElement ||
        target instanceof HTMLAnchorElement
      ) {
        e.preventDefault();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;
      const editable = isEditableTarget(e.target);

      // Block view-source, save page, print, and DevTools shortcuts
      const isDevTools =
        e.key === 'F12' ||
        (ctrlOrMeta && e.shiftKey && (key === 'i' || key === 'j' || key === 'c'));
      const isSaveOrSource =
        ctrlOrMeta && (key === 's' || key === 'u' || key === 'p');
      const isCopyOrSelectAll =
        !editable && ctrlOrMeta && (key === 'c' || key === 'x' || key === 'a');

      if (isDevTools || isSaveOrSource || isCopyOrSelectAll) {
        e.preventDefault();
        showNotice('Protected wedding keepsake · © Safiyanu & Salima');
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('copy', handleCopyOrCut);
    document.addEventListener('cut', handleCopyOrCut);
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('copy', handleCopyOrCut);
      document.removeEventListener('cut', handleCopyOrCut);
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('keydown', handleKeyDown);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (!notice) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2E101E] text-[#F7DDA0] border border-[#F3C86A]/60 shadow-xl text-xs font-medium pointer-events-none whitespace-nowrap"
    >
      <ShieldCheck className="w-3.5 h-3.5 text-[#F3C86A] shrink-0" />
      <span>{notice}</span>
    </div>
  );
}
