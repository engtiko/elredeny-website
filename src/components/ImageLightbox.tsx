import { useEffect } from 'react';
import { X } from 'lucide-react';

interface ImageLightboxProps {
  src: string | null;
  title: string;
  onClose: () => void;
}

export function ImageLightbox({ src, title, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (!src) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-sm border border-[#e7bd64]/40 bg-[#120d08] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#fff0d7]/[0.08] px-5 py-3.5">
          <div className="font-display text-sm font-bold text-[#f5f4f7]">
            {title}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق العرض المكبر"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#fff0d7]/[0.12] text-[#c8c0b4] transition-colors hover:border-[#e7bd64] hover:text-[#f5f4f7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex max-h-[calc(92vh-58px)] items-center justify-center bg-[#0e0904] p-4">
          <img
            src={src}
            alt={title}
            referrerPolicy="no-referrer"
            className="max-h-[80vh] w-auto max-w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
