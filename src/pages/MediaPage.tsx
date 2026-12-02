import { useState } from 'react';
import { ArrowUpRight, Film, Image as ImageIcon, Search, X } from 'lucide-react';
import {
  MEDIA_ASSETS,
  NEWS_ARTICLES,
  OFFICIAL_LINKS,
  REPORT_DOCUMENTS,
} from '../data/fresnilloData';
import { NewsArticle } from '../types';
import { NewsCard } from '../components/NewsCard';
import { NewsModal } from '../components/NewsModal';
import { NewsletterSection } from '../components/NewsletterSection';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { ResilientImage } from '../components/ResilientImage';

const MEDIA_CATEGORIES = [
  'All',
  'Corporate News',
  'Financial Results',
  'Production Updates',
  'Sustainability',
  'Exploration and Development',
] as const;

const GALLERY_ITEMS = [
  {
    src: MEDIA_ASSETS.heroOpenPit,
    alt: 'Aerial overview of open-pit mining terraces in northern Mexico',
    title: 'Open-Pit Gold Mining Infrastructure',
    location: 'Sonora Region (Illustrative Operations Visual)',
  },
  {
    src: MEDIA_ASSETS.undergroundSilver,
    alt: 'Underground silver haulage and tunnel support in Mexico',
    title: 'Underground Silver Drift Operations',
    location: 'Zacatecas Belt (Illustrative Operations Visual)',
  },
  {
    src: MEDIA_ASSETS.processingPlant,
    alt: 'Mineral flotation plant and thickener tanks',
    title: 'Beneficiation & Milling Complex',
    location: 'Highland Processing Facility (Illustrative Visual)',
  },
  {
    src: MEDIA_ASSETS.rehabilitation,
    alt: 'Environmental land restoration and native desert flora',
    title: 'Progressive Environmental Rehabilitation',
    location: 'Desert Reclamation Programme (Illustrative Visual)',
  },
  {
    src: MEDIA_ASSETS.engineersSafety,
    alt: 'Mining geologists and engineers reviewing geological plans in PPE',
    title: 'Geological Survey & Safety Culture',
    location: 'Exploration & Field Operations (Illustrative Visual)',
  },
  {
    src: MEDIA_ASSETS.bullionOre,
    alt: 'Refined silver bullion bars and mineralised silver-gold ore',
    title: 'Refined Silver Bullion & Ore Specimen',
    location: 'Precious Metals Output (Illustrative Visual)',
  },
];

export function MediaPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [lightboxImage, setLightboxImage] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredArticles = NEWS_ARTICLES.filter((article) => {
    const matchesCategory =
      selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch =
      !normalizedQuery ||
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.summary.toLowerCase().includes(normalizedQuery) ||
      article.category.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <PageMeta
        title="Media"
        description="Latest corporate news, press releases, production updates, photo gallery, videos, and publications for Fresnillo plc."
      />

      <PageHero
        kicker="Media Centre"
        title="NEWS, PRESS RELEASES & MEDIA GALLERY"
        subtitle="Corporate announcements, operational updates, visual documentation, and official publications."
        image={MEDIA_ASSETS.heroOpenPit}
        imageAlt="Aerial view of open-pit precious metals mining site"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Media' }]}
      />

      {/* Sub-Nav */}
      <div className="bg-[#F3F5F6] border-b border-[#AEB8BF]/35">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#102D45]">
          <a href="#latest-news" className="hover:text-[#B69A5A] transition-colors">Latest News</a>
          <a href="#press-releases" className="hover:text-[#B69A5A] transition-colors">Press Releases</a>
          <a href="#media-gallery" className="hover:text-[#B69A5A] transition-colors">Media Gallery</a>
          <a href="#videos" className="hover:text-[#B69A5A] transition-colors">Videos</a>
          <a href="#publications" className="hover:text-[#B69A5A] transition-colors">Publications</a>
        </div>
      </div>

      {/* News Search & Category Filtering */}
      <section id="latest-news" className="bg-white py-16 md:py-20">
        <div id="press-releases" className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
                Corporate Announcements
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
                LATEST NEWS & PRESS RELEASES
              </h2>
            </div>

            <div className="relative w-full lg:w-80">
              <label htmlFor="media-search" className="sr-only">
                Search announcements
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#AEB8BF]"
                aria-hidden="true"
              />
              <input
                id="media-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search news or topics..."
                className="w-full border border-[#AEB8BF]/60 bg-white pl-10 pr-4 py-2.5 text-sm text-[#20272C] placeholder:text-[#20272C]/45 focus:border-[#102D45] focus:outline-none"
              />
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 pb-6 border-b border-[#F3F5F6]">
            {MEDIA_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  selectedCategory === category
                    ? 'bg-[#102D45] text-white'
                    : 'bg-[#F3F5F6] text-[#20272C]/80 hover:bg-[#AEB8BF]/25 hover:text-[#102D45]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="my-12 border border-[#AEB8BF]/40 bg-[#F3F5F6] p-10 text-center space-y-3">
              <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#102D45]">
                No matching corporate updates found
              </p>
              <p className="text-sm text-[#20272C]/75">
                Try clearing your search keyword or selecting a different category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="bg-[#102D45] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0A1E2F] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <NewsCard
                  key={article.id}
                  article={article}
                  onSelect={(item) => setSelectedArticle(item)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Photo Gallery */}
      <section id="media-gallery" className="bg-[#F3F5F6] py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              <ImageIcon className="h-4 w-4" aria-hidden="true" />
              Photo Gallery
            </div>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
              MINING OPERATIONS & STEWARDSHIP IMAGERY
            </h2>
            <p className="mt-2 text-sm text-[#20272C]/75">
              Illustrative mining photography created for this demonstration concept. Click any
              photograph to inspect in full detail.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setLightboxImage(item)}
                className="group text-left bg-white border border-[#AEB8BF]/40 overflow-hidden transition-shadow hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full bg-[#102D45] overflow-hidden">
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-[family-name:var(--font-heading)] text-sm font-bold text-[#102D45]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#20272C]/65">{item.location}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Videos & Publications */}
      <section id="videos" className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              <Film className="h-4 w-4" aria-hidden="true" />
              Corporate Videos & Broadcasts
            </div>
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#102D45]">
              OPERATIONS & COMMUNITY DOCUMENTARIES
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#20272C]/80">
              Explore official corporate presentations, Zacatecas Pro Empleo community spotlights,
              and underground engineering highlights via Fresnillo plc’s verified media library.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={OFFICIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#102D45] px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#0A1E2F] transition-colors"
              >
                Watch on YouTube
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={OFFICIAL_LINKS.media}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#102D45] px-5 py-3 text-xs font-semibold tracking-wider text-[#102D45] uppercase hover:bg-[#102D45] hover:text-white transition-colors"
              >
                Official Media Centre
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div id="publications" className="lg:col-span-6 bg-[#F3F5F6] border border-[#AEB8BF]/40 p-6 sm:p-8 space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Publications & Media Contacts
            </p>
            <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#102D45]">
              CORPORATE PUBLICATIONS
            </h3>
            <ul className="divide-y divide-[#AEB8BF]/35">
              {REPORT_DOCUMENTS.map((doc) => (
                <li key={doc.id} className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#102D45]">{doc.title}</p>
                    <p className="text-xs text-[#20272C]/65">{doc.category} · {doc.period}</p>
                  </div>
                  <a
                    href={doc.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#B69A5A] hover:text-[#102D45] whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                  >
                    Access
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <NewsletterSection />

      {/* News Reader Modal */}
      <NewsModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />

      {/* Gallery Lightbox Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white border border-[#AEB8BF]/50 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close photo lightbox"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center bg-[#102D45] text-white hover:bg-[#0A1E2F]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <ResilientImage
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="w-full max-h-[75vh] object-contain bg-[#0A1E2F]"
            />
            <div className="p-4 sm:p-5 bg-white">
              <h3 className="font-[family-name:var(--font-heading)] text-base font-bold text-[#102D45]">
                {lightboxImage.title}
              </h3>
              <p className="text-xs text-[#20272C]/70 mt-0.5">{lightboxImage.location}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
