import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Compass,
  FileText,
  Landmark,
  Layers,
  Pickaxe,
  ShieldCheck,
} from 'lucide-react';
import {
  COMPANY_KEY_STATS,
  MEDIA_ASSETS,
  NEWS_ARTICLES,
  OFFICIAL_LINKS,
} from '../data/fresnilloData';
import { NewsArticle } from '../types';
import { FinancialCharts } from '../components/FinancialCharts';
import { MexicoOperationsMap } from '../components/MexicoOperationsMap';
import { NewsCard } from '../components/NewsCard';
import { NewsModal } from '../components/NewsModal';
import { NewsletterSection } from '../components/NewsletterSection';
import { PageMeta } from '../components/PageMeta';
import { ResilientImage } from '../components/ResilientImage';

const NEWS_CATEGORIES = [
  'All',
  'Corporate News',
  'Financial Results',
  'Production Updates',
  'Sustainability',
  'Exploration and Development',
] as const;

export function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const [activeNewsCategory, setActiveNewsCategory] = useState<string>('All');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const filteredNews =
    activeNewsCategory === 'All'
      ? NEWS_ARTICLES.slice(0, 3)
      : NEWS_ARTICLES.filter((item) => item.category === activeNewsCategory);

  const heroAnim = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <div>
      <PageMeta
        title="Home"
        description="Independent corporate website redesign demonstration for Fresnillo plc, the world's leading primary silver producer and one of Mexico's largest gold producers."
      />

      {/* SECTION 1: HERO BANNER */}
      <section className="relative min-h-[82vh] flex items-center bg-[#102D45] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={MEDIA_ASSETS.heroOpenPit}
            alt="Large-scale open-pit precious metals mine in the northern Mexico sierra highlands"
            loading="eager"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A1E2F]/90 via-[#102D45]/72 to-[#0A1E2F]/45"
          />
        </div>

        <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <motion.div {...heroAnim} className="max-w-3xl space-y-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#B69A5A] uppercase">
              Precious Metals Group · Mexico · LSE & BMV: FRES
            </p>
            <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
              LIVING UP TO OUR PURPOSE
            </h1>
            <p className="text-base sm:text-lg lg:text-xl leading-relaxed text-white/90 max-w-2xl">
              We are a leading precious metals group based in Mexico, recognised as the world’s
              leading primary silver producer and one of Mexico’s largest gold producers.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-[#B69A5A] px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 hover:bg-[#977D42] transition-colors"
              >
                EXPLORE OUR BUSINESS
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/operations"
                className="inline-flex items-center gap-2 border border-white/60 bg-[#102D45]/50 px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 hover:bg-white hover:text-[#102D45] transition-colors"
              >
                OUR OPERATIONS
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#company-intro"
          aria-label="Scroll to company introduction"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/75 hover:text-white transition-colors"
        >
          <span className="text-[11px] font-medium tracking-[0.18em] uppercase">Scroll</span>
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </section>

      {/* SECTION 2: COMPANY INTRODUCTION */}
      <section id="company-intro" className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#B69A5A] uppercase">
              Who We Are
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D45]">
              BUILDING LONG-TERM VALUE THROUGH RESPONSIBLE MINING
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#20272C]/80">
              Fresnillo plc combines extensive mining experience, a strong resource base and
              operational expertise to create sustainable long-term value for shareholders,
              employees, communities and other stakeholders.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: '01.',
                title: 'World-Class Operations',
                text: 'High-potential silver and gold mines concentrated in Mexico’s premier geological belts, spanning flagship underground districts and open-pit gold complexes.',
                image: MEDIA_ASSETS.undergroundSilver,
                alt: 'Underground mining haulage and mineralised drift in Zacatecas',
                to: '/operations',
                cta: 'Explore Operations',
              },
              {
                num: '02.',
                title: 'Sustainable Development',
                text: 'Contributing to the wellbeing of people through safe working conditions, closed-circuit water stewardship, high renewable energy usage, and community partnerships.',
                image: MEDIA_ASSETS.rehabilitation,
                alt: 'Environmental rehabilitation and native flora restoration at mine site',
                to: '/sustainability',
                cta: 'Explore Sustainability',
              },
              {
                num: '03.',
                title: 'Long-Term Growth',
                text: 'Disciplined mineral exploration and advanced development projects including Orisyvo, Tajitos, Rodeo and Guanajuato sustaining multi-decade resource longevity.',
                image: MEDIA_ASSETS.processingPlant,
                alt: 'Modern mineral processing facility and conveyor infrastructure',
                to: '/operations#exploration-projects',
                cta: 'Explore Growth Pipeline',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group flex flex-col border border-[#AEB8BF]/40 bg-white transition-shadow duration-200 hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#102D45]">
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#B69A5A]">
                      {item.num}
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-heading)] text-xl font-bold text-[#102D45]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#20272C]/80">{item.text}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#F3F5F6]">
                    <Link
                      to={item.to}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#102D45] uppercase hover:text-[#B69A5A] transition-colors"
                    >
                      {item.cta}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: COMPANY STATISTICS */}
      <section className="bg-[#102D45] text-white py-16 md:py-20 border-y border-[#B69A5A]/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {COMPANY_KEY_STATS.map((stat) => (
              <div key={stat.label} className="border-t border-white/20 pt-5">
                <p className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-bold text-[#B69A5A] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-2 font-[family-name:var(--font-heading)] text-sm font-semibold tracking-wide text-white uppercase">
                  {stat.label}
                </p>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#AEB8BF]">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 pt-6 border-t border-white/10 text-xs text-[#AEB8BF]">
            Note: Figures and operational status information should be verified against the latest
            official Fresnillo plc corporate disclosures at www.fresnilloplc.com.
          </p>
        </div>
      </section>

      {/* SECTION 4: OUR OPERATIONS */}
      <section className="bg-[#F3F5F6] py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#B69A5A] uppercase">
                Our Operations
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D45]">
                WORLD-CLASS MINING OPERATIONS
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#20272C]/80">
                Our operations are concentrated in Mexico, a country with significant geological
                resources, established mining expertise and strong potential for continued growth.
              </p>
            </div>
            <Link
              to="/operations"
              className="inline-flex items-center gap-2 bg-[#102D45] px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 hover:bg-[#0A1E2F] transition-colors self-start md:self-auto"
            >
              EXPLORE OUR PORTFOLIO
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <MexicoOperationsMap />
        </div>
      </section>

      {/* SECTION 5: OUR STRATEGY */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#B69A5A] uppercase">
              Strategic Framework
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D45]">
              CREATING VALUE ACROSS PRECIOUS METAL CYCLES
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#20272C]/80">
              Our strategy focuses on developing high-potential silver and gold projects into
              low-cost, world-class mines while maintaining operational discipline and investing in
              long-term growth.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Pickaxe,
                title: 'Operational Excellence',
                description:
                  'Maximising potential from existing underground and open-pit operations through technical innovation, productivity gains, and cost discipline.',
                to: '/about#our-strategy',
              },
              {
                icon: Compass,
                title: 'Growth and Exploration',
                description:
                  'Expanding mineral reserves and advancing high-potential Mexican projects from early exploration through feasibility and construction.',
                to: '/operations#exploration-projects',
              },
              {
                icon: Landmark,
                title: 'Financial Discipline',
                description:
                  'Preserving a resilient balance sheet, disciplined capital allocation, and sustainable shareholder returns through commodity cycles.',
                to: '/investors#investment-case',
              },
              {
                icon: ShieldCheck,
                title: 'Sustainable Development',
                description:
                  'Placing workforce safety, environmental stewardship, water efficiency, and constructive community engagement at the centre of every decision.',
                to: '/sustainability',
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col justify-between bg-[#F3F5F6] border border-[#AEB8BF]/35 p-6 transition-colors hover:bg-white hover:border-[#102D45]/40"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center bg-[#102D45] text-[#B69A5A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-[family-name:var(--font-heading)] text-lg font-bold text-[#102D45]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#20272C]/80">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#AEB8BF]/30">
                    <Link
                      to={pillar.to}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#102D45] hover:text-[#B69A5A] transition-colors"
                    >
                      Learn More
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: SUSTAINABILITY */}
      <section className="relative bg-[#102D45] text-white py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={MEDIA_ASSETS.rehabilitation}
            alt="Restored hillside biodiversity and environmental management around mining terrain"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0A1E2F]/90 via-[#102D45]/85 to-[#0A1E2F]/92"
          />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#B69A5A] uppercase">
              HSECR & Responsibility
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
              MINING RESPONSIBLY. CREATING A BETTER FUTURE.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/85">
              Our purpose is to contribute to the wellbeing of people through the sustainable mining
              of silver and gold.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Health and Safety',
                text: 'Zero-harm ambition led by our Integrated HSECR Management System, visible leadership safety walks, and continuous TRIFR reduction.',
                to: '/sustainability#health-safety',
              },
              {
                title: 'Environmental Management',
                text: 'Climate disclosures aligned with TCFD, high renewable electricity adoption, closed-circuit water recycling, and progressive reclamation.',
                to: '/sustainability#environment',
              },
              {
                title: 'Community Development',
                text: 'Long-term strategic partnerships supporting local education, water access, regional healthcare, and entrepreneurship such as Pro Empleo.',
                to: '/sustainability#communities',
              },
              {
                title: 'People and Culture',
                text: 'Building an inclusive, skilled, and ethical workforce across Mexico with technical training and leadership development.',
                to: '/sustainability#our-people',
              },
            ].map((sub) => (
              <Link
                key={sub.title}
                to={sub.to}
                className="group bg-[#0A1E2F]/75 backdrop-blur-sm border border-white/15 p-6 transition-colors hover:border-[#B69A5A]"
              >
                <h3 className="font-[family-name:var(--font-heading)] text-base font-bold text-white group-hover:text-[#B69A5A] transition-colors">
                  {sub.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#AEB8BF]">{sub.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#B69A5A]">
                  Read Approach
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10">
            <Link
              to="/sustainability"
              className="inline-flex items-center gap-2 bg-[#B69A5A] px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 hover:bg-[#977D42] transition-colors"
            >
              EXPLORE OUR SUSTAINABILITY APPROACH
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7: INVESTOR RELATIONS */}
      <section className="bg-[#F3F5F6] py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#B69A5A] uppercase">
                Investor Relations
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D45]">
                DELIVERING LONG-TERM SHAREHOLDER VALUE
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#20272C]/80">
                Access the latest financial information, operational updates, company announcements
                and reporting materials.
              </p>
            </div>

            {/* Exchange Listing Box */}
            <div className="bg-[#102D45] text-white px-6 py-4 border border-[#B69A5A]/35 shrink-0">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
                Public Listings
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-4 font-[family-name:var(--font-mono)] text-sm font-semibold tabular-nums">
                <span>LSE: FRES</span>
                <span className="text-white/30" aria-hidden="true">|</span>
                <span>BMV: FRES</span>
              </div>
              <div className="mt-2 flex items-center gap-4 text-xs">
                <a
                  href={OFFICIAL_LINKS.lse}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#AEB8BF] hover:text-white transition-colors"
                >
                  Official LSE Page
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <Link
                  to="/investors#share-information"
                  className="text-[#B69A5A] hover:text-white transition-colors"
                >
                  Share Info
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {[
              {
                title: 'Annual Reports',
                desc: 'Integrated Annual Reports, strategic reviews, and audited consolidated financial statements.',
                to: '/investors#annual-reports',
              },
              {
                title: 'Financial Results',
                desc: 'Full-year and interim revenue, EBITDA, cash flow, and capital allocation presentations.',
                to: '/investors#financial-results',
              },
              {
                title: 'Production Reports',
                desc: 'Quarterly and annual silver, gold, lead, and zinc production across all operating mines.',
                to: '/investors#production-reports',
              },
              {
                title: 'Regulatory Announcements',
                desc: 'RNS market disclosures, board updates, dividend declarations, and corporate notices.',
                to: '/investors#announcements',
              },
            ].map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="group bg-white border border-[#AEB8BF]/40 p-6 transition-all hover:border-[#102D45] hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <FileText className="h-5 w-5 text-[#B69A5A]" aria-hidden="true" />
                  <ArrowRight
                    className="h-4 w-4 text-[#AEB8BF] group-hover:text-[#102D45] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-heading)] text-base font-bold text-[#102D45]">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#20272C]/75">
                  {card.desc}
                </p>
              </Link>
            ))}
          </div>

          <FinancialCharts />
        </div>
      </section>

      {/* SECTION 8: LATEST NEWS AND ANNOUNCEMENTS */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#B69A5A] uppercase">
                Media Centre
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D45]">
                NEWS AND CORPORATE UPDATES
              </h2>
            </div>

            <Link
              to="/media"
              className="inline-flex items-center gap-2 border border-[#102D45] px-5 py-3 text-xs font-semibold tracking-wider text-[#102D45] uppercase whitespace-nowrap shrink-0 hover:bg-[#102D45] hover:text-white transition-colors self-start md:self-auto"
            >
              VIEW ALL ANNOUNCEMENTS
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Category Filters */}
          <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#F3F5F6] pb-4">
            {NEWS_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveNewsCategory(category)}
                className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  activeNewsCategory === category
                    ? 'bg-[#102D45] text-white'
                    : 'bg-[#F3F5F6] text-[#20272C]/80 hover:bg-[#AEB8BF]/25 hover:text-[#102D45]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredNews.map((article) => (
              <NewsCard
                key={article.id}
                article={article}
                onSelect={(item) => setSelectedArticle(item)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: ANNUAL REPORT FEATURE */}
      <section className="bg-[#102D45] text-white py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Styled Report Cover Preview */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm bg-[#0A1E2F] border border-[#B69A5A]/50 p-8 shadow-2xl flex flex-col justify-between min-h-[420px]">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <span className="font-[family-name:var(--font-heading)] text-sm font-bold tracking-[0.14em] text-white">
                    FRESNILLO plc
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#B69A5A]">
                    2025
                  </span>
                </div>

                <div className="my-6 aspect-[16/10] w-full overflow-hidden border border-white/15">
                  <ResilientImage
                    src={MEDIA_ASSETS.bullionOre}
                    alt="Annual Report visual featuring refined silver bullion and precious metal ore"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B69A5A] uppercase">
                    Annual Report & Accounts
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-heading)] text-xl font-bold leading-snug text-white">
                    Building a Stronger and More Sustainable Future
                  </p>
                </div>
              </div>
            </div>

            {/* Report Copy */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#B69A5A] uppercase">
                Annual Reporting
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                BUILDING A STRONGER AND MORE SUSTAINABLE FUTURE
              </h2>
              <p className="text-base leading-relaxed text-[#AEB8BF] max-w-2xl">
                Discover our operational performance, financial results, strategic priorities and
                sustainability commitments across our Mexican silver and gold mining portfolio.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/investors#annual-reports"
                  className="inline-flex items-center gap-2 bg-[#B69A5A] px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 hover:bg-[#977D42] transition-colors"
                >
                  VIEW ANNUAL REPORT
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={OFFICIAL_LINKS.reports}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/40 px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 hover:bg-white hover:text-[#102D45] transition-colors"
                >
                  Official Reports Archive
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: CAREERS */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] overflow-hidden bg-[#102D45]">
                <ResilientImage
                  src={MEDIA_ASSETS.engineersSafety}
                  alt="Mining engineers and geologists collaborating in safety gear at a Mexican mine site"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#B69A5A] uppercase">
                  Careers & Culture
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D45]">
                  BUILD YOUR FUTURE WITH FRESNILLO
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#20272C]/80">
                  Explore opportunities to work with a team committed to operational excellence,
                  professional development and responsible mining.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#F3F5F6]">
                {[
                  {
                    icon: Layers,
                    title: 'Workplace Culture',
                    text: 'Collaborative, merit-driven environment across Mexico and London.',
                  },
                  {
                    icon: Compass,
                    title: 'Career Development',
                    text: 'Technical engineering pathways and continuous leadership training.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Safety Culture',
                    text: 'Uncompromising commitment to protecting every colleague’s wellbeing.',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="space-y-1.5">
                      <Icon className="h-4 w-4 text-[#B69A5A]" aria-hidden="true" />
                      <h3 className="font-[family-name:var(--font-heading)] text-sm font-bold text-[#102D45]">
                        {item.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#20272C]/75">{item.text}</p>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2">
                <Link
                  to="/careers"
                  className="inline-flex items-center gap-2 bg-[#102D45] px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 hover:bg-[#0A1E2F] transition-colors"
                >
                  EXPLORE CAREERS
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: NEWSLETTER */}
      <NewsletterSection />

      {/* News Article Reader Modal */}
      <NewsModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
    </div>
  );
}
