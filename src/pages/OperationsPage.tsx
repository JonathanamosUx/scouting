import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { MEDIA_ASSETS, MINING_OPERATIONS } from '../data/fresnilloData';
import { MexicoOperationsMap } from '../components/MexicoOperationsMap';
import { NewsletterSection } from '../components/NewsletterSection';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { ResilientImage } from '../components/ResilientImage';

type PortfolioFilter = 'All' | 'Operating Mines' | 'Development & Exploration';

export function OperationsPage() {
  const [filter, setFilter] = useState<PortfolioFilter>('All');

  const operatingMines = MINING_OPERATIONS.filter(
    (m) => m.type === 'Underground' || m.type === 'Open-Pit'
  );
  const pipelineProjects = MINING_OPERATIONS.filter(
    (m) => m.type === 'Development Project' || m.type === 'Exploration Project'
  );

  const displayedItems =
    filter === 'All'
      ? MINING_OPERATIONS
      : filter === 'Operating Mines'
        ? operatingMines
        : pipelineProjects;

  return (
    <div>
      <PageMeta
        title="Our Operations"
        description="Explore Fresnillo plc's verified mining portfolio across Zacatecas, Chihuahua, Durango, Sonora, and Guanajuato in Mexico."
      />

      <PageHero
        kicker="Our Operations"
        title="WORLD-CLASS MINING OPERATIONS IN MEXICO"
        subtitle="Concentrated in Mexico's premier precious metals belts, spanning underground primary silver mines, open-pit gold complexes, and advanced exploration projects."
        image={MEDIA_ASSETS.processingPlant}
        imageAlt="Modern mineral processing plant and thickeners in Mexico"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Operations' }]}
      />

      {/* Section Sub-Nav */}
      <div className="bg-[#F3F5F6] border-b border-[#AEB8BF]/35">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#102D45]">
          <a href="#overview" className="hover:text-[#B69A5A] transition-colors">Operations Overview</a>
          <a href="#mining-portfolio" className="hover:text-[#B69A5A] transition-colors">Mining Portfolio</a>
          <a href="#exploration-projects" className="hover:text-[#B69A5A] transition-colors">Exploration Projects</a>
          <a href="#development-projects" className="hover:text-[#B69A5A] transition-colors">Development & Infrastructure</a>
        </div>
      </div>

      {/* Overview & Interactive Map */}
      <section id="overview" className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Operations Overview
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
              GEOGRAPHIC CONCENTRATION & REGIONAL SYNERGIES
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#20272C]/80">
              Fresnillo plc reports eight mine operations across Mexico (noting that Soledad-Dipolos
              operations remain suspended and Noche Buena is advancing through planned closure),
              supported by four primary development and exploration projects.
            </p>
          </div>

          <MexicoOperationsMap />
        </div>
      </section>

      {/* Mining Portfolio Grid */}
      <section id="mining-portfolio" className="bg-[#F3F5F6] py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
                Asset Profiles
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
                MINING PORTFOLIO & PROJECT PROFILES
              </h2>
            </div>

            <div className="inline-flex flex-wrap bg-white p-1 border border-[#AEB8BF]/40 self-start">
              {(['All', 'Operating Mines', 'Development & Exploration'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    filter === tab
                      ? 'bg-[#102D45] text-white'
                      : 'text-[#20272C]/75 hover:text-[#102D45]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedItems.map((asset) => (
              <article
                key={asset.id}
                className="flex flex-col bg-white border border-[#AEB8BF]/40 overflow-hidden"
              >
                <div className="aspect-[16/10] w-full bg-[#102D45] overflow-hidden">
                  <ResilientImage
                    src={asset.image}
                    alt={asset.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#20272C]/70 font-medium">
                      <span className="inline-flex items-center gap-1 text-[#102D45] font-semibold">
                        <MapPin className="h-3.5 w-3.5 text-[#B69A5A]" aria-hidden="true" />
                        {asset.state}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{asset.type}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#102D45]">{asset.status}</span>
                    </div>

                    <div>
                      <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#102D45]">
                        {asset.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#B69A5A]">
                        Main Mineral: {asset.metals}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#20272C]/80">
                      {asset.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#F3F5F6]">
                    <a
                      href={asset.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#102D45] uppercase hover:text-[#B69A5A] transition-colors"
                    >
                      Official Source Page
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Exploration & Development Pipeline */}
      <section id="exploration-projects" className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Exploration & Development Pipeline
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
              ADVANCING LONG-TERM PRECIOUS METALS GROWTH
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#20272C]/80">
              Our exploration teams focus on extending mine life near existing processing hubs
              while advancing key district-scale projects through technical and community evaluation.
            </p>
          </div>

          <div id="development-projects" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-[#F3F5F6] border border-[#AEB8BF]/40 p-8 space-y-4">
              <p className="text-xs font-semibold tracking-wider text-[#B69A5A] uppercase">
                Processing & Infrastructure
              </p>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#102D45]">
                MILLING, FLOTATION & DYNAMIC LEACHING
              </h3>
              <p className="text-sm leading-relaxed text-[#20272C]/85">
                Fresnillo operates dedicated crushing, grinding, flotation, and cyanidation/dynamic
                leaching circuits tailored to each ore body. Regional clustering in Zacatecas and
                Sonora enables shared metallurgical infrastructure, power distribution, and water
                recycling networks.
              </p>
            </div>

            <div className="bg-[#102D45] text-white p-8 space-y-4">
              <p className="text-xs font-semibold tracking-wider text-[#B69A5A] uppercase">
                Key Pipeline Projects
              </p>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">
                ORISYVO · TAJITOS · RODEO · GUANAJUATO
              </h3>
              <p className="text-sm leading-relaxed text-[#AEB8BF]">
                Each advanced project undergoes structured stage-gate engineering, geotechnical
                drilling, metallurgical testing, and local stakeholder consultation prior to board
                development sanction.
              </p>
            </div>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
