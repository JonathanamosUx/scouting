import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { NewsArticle } from '../types';
import { ResilientImage } from './ResilientImage';

interface NewsModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export function NewsModal({ article, onClose }: NewsModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="news-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white border border-[#AEB8BF]/50 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-[16/9] w-full bg-[#102D45] relative">
          <ResilientImage
            src={article.image}
            alt={article.imageAlt}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article preview"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center bg-[#102D45]/90 text-white hover:bg-[#0A1E2F] transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#20272C]/70 font-medium">
            <span className="text-[#B69A5A] font-semibold">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            {article.isDemoSample && (
              <>
                <span aria-hidden="true">·</span>
                <span>Demonstration Summary</span>
              </>
            )}
          </div>

          <h2
            id="news-modal-title"
            className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-bold text-[#102D45]"
          >
            {article.title}
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-[#20272C]/85">
            {article.content}
          </p>

          <div className="pt-4 border-t border-[#F3F5F6] flex flex-wrap items-center justify-between gap-4">
            <a
              href={article.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#102D45] uppercase hover:text-[#B69A5A] transition-colors"
            >
              Visit Official Fresnillo Resource
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="bg-[#102D45] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0A1E2F] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
