import { ArrowRight } from 'lucide-react';
import { NewsArticle } from '../types';
import { ResilientImage } from './ResilientImage';

interface NewsCardProps {
  article: NewsArticle;
  onSelect: (article: NewsArticle) => void;
}

export function NewsCard({ article, onSelect }: NewsCardProps) {
  return (
    <article className="group flex flex-col bg-white border border-[#AEB8BF]/40 transition-shadow duration-200 hover:shadow-md">
      <div className="aspect-[16/10] w-full overflow-hidden bg-[#102D45]">
        <ResilientImage
          src={article.image}
          alt={article.imageAlt}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#20272C]/65 font-medium">
            <span className="text-[#B69A5A] font-semibold">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
          </div>

          <h3 className="mt-3 font-[family-name:var(--font-heading)] text-lg font-bold leading-snug text-[#102D45] group-hover:text-[#0A1E2F]">
            {article.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#20272C]/80">
            {article.summary}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#F3F5F6] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(article)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#102D45] hover:text-[#B69A5A] transition-colors"
          >
            Read More
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {article.isDemoSample && (
            <span className="text-[11px] text-[#20272C]/55">Demo Summary</span>
          )}
        </div>
      </div>
    </article>
  );
}
