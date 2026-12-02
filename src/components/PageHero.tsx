import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeroProps {
  title: string;
  subtitle: string;
  kicker?: string;
  image: string;
  imageAlt: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHero({
  title,
  subtitle,
  kicker,
  image,
  imageAlt,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative bg-[#102D45] text-white overflow-hidden">
      <div className="absolute inset-0">
        <ResilientImage
          src={image}
          alt={imageAlt}
          loading="eager"
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A1E2F]/92 via-[#102D45]/82 to-[#102D45]/60"
        />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#AEB8BF]">
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-2">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#B69A5A]" aria-hidden="true" />}
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-white transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {kicker && (
          <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#B69A5A] uppercase">
            {kicker}
          </p>
        )}
        <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
