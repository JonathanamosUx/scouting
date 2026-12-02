import { ArrowUpRight, Droplets, Flame, HeartHandshake, Leaf, ShieldAlert, Users } from 'lucide-react';
import { MEDIA_ASSETS, OFFICIAL_LINKS } from '../data/fresnilloData';
import { NewsletterSection } from '../components/NewsletterSection';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { ResilientImage } from '../components/ResilientImage';

export function SustainabilityPage() {
  return (
    <div>
      <PageMeta
        title="Sustainability"
        description="Explore Fresnillo plc's HSECR sustainability strategy: health and safety, water management, renewable electricity, biodiversity, and community partnerships."
      />

      <PageHero
        kicker="Sustainability & HSECR"
        title="MINING RESPONSIBLY. CREATING A BETTER FUTURE."
        subtitle="Our purpose is to contribute to the wellbeing of people through the sustainable mining of silver and gold."
        image={MEDIA_ASSETS.rehabilitation}
        imageAlt="Restored desert hillside flora and land rehabilitation at a Mexican mining site"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Sustainability' }]}
      />

      {/* Section Sub-Nav */}
      <div className="bg-[#F3F5F6] border-b border-[#AEB8BF]/35">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#102D45]">
          <a href="#overview" className="hover:text-[#B69A5A] transition-colors">Overview</a>
          <a href="#health-safety" className="hover:text-[#B69A5A] transition-colors">Health and Safety</a>
          <a href="#environment" className="hover:text-[#B69A5A] transition-colors">Environment</a>
          <a href="#communities" className="hover:text-[#B69A5A] transition-colors">Communities</a>
          <a href="#our-people" className="hover:text-[#B69A5A] transition-colors">Our People</a>
          <a href="#reports" className="hover:text-[#B69A5A] transition-colors">Sustainability Reports</a>
        </div>
      </div>

      {/* Strategy Overview */}
      <section id="overview" className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
                Sustainability Strategy
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
                INTEGRATED HSECR GOVERNANCE
              </h2>
              <p className="text-base leading-relaxed text-[#20272C]/85">
                Fresnillo plc manages environmental, social, and safety performance through its
                Integrated Health, Safety, Environment and Community Relations (HSECR) Management
                System, overseen directly by a dedicated Board HSECR Committee.
              </p>
              <p className="text-base leading-relaxed text-[#20272C]/85">
                Sustainability priorities are embedded into operational planning and aligned with
                international frameworks including the Task Force on Climate-related Financial
                Disclosures (TCFD), CDP reporting, and the United Nations Sustainable Development
                Goals (SDGs).
              </p>
            </div>
            <div className="lg:col-span-5 bg-[#F3F5F6] border border-[#AEB8BF]/40 p-6 sm:p-8 space-y-4">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#B69A5A] uppercase">
                Verified Qualitative Commitments
              </p>
              <ul className="space-y-3 text-sm text-[#20272C]/85">
                <li className="border-b border-[#AEB8BF]/30 pb-2.5">
                  Majority electricity sourced from renewable generation across operations
                </li>
                <li className="border-b border-[#AEB8BF]/30 pb-2.5">
                  Closed-circuit water recycling and municipal wastewater reuse in arid regions
                </li>
                <li className="border-b border-[#AEB8BF]/30 pb-2.5">
                  Continuous TRIFR and LTIFR safety tracking with transparent incident reporting
                </li>
                <li>
                  Strategic local partnerships including entrepreneurship and regional healthcare
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Health & Safety */}
      <section id="health-safety" className="bg-[#102D45] text-white py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] overflow-hidden">
                <ResilientImage
                  src={MEDIA_ASSETS.engineersSafety}
                  alt="Mining engineers in personal protective equipment reviewing site safety maps"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                Health and Safety
              </div>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-white">
                HUMAN LIFE IS OUR HIGHEST PRIORITY
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#AEB8BF]">
                Our safety culture focuses on eliminating fatalities and reducing Total Recordable
                Injury Frequency Rates (TRIFR) and Lost Time Injury Frequency Rates (LTIFR) across
                both employees and contractors.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#AEB8BF]">
                Key programmes include critical risk controls for underground ground support,
                ventilation monitoring, equipment collision avoidance, and occupational health
                screenings across every Mexican operating unit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Environment: Water, Energy, Biodiversity */}
      <section id="environment" className="bg-[#F3F5F6] py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Environmental Management
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
              WATER, ENERGY & BIODIVERSITY STEWARDSHIP
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#AEB8BF]/40 p-6 space-y-3">
              <Droplets className="h-6 w-6 text-[#102D45]" aria-hidden="true" />
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#102D45]">
                Water Management
              </h3>
              <p className="text-sm leading-relaxed text-[#20272C]/80">
                Operating in water-scarce regions of northern Mexico, Fresnillo maximises
                closed-circuit process water recirculation, utilises mine groundwater and treated
                municipal wastewater, and shares treated water with neighbouring communities.
              </p>
            </div>

            <div className="bg-white border border-[#AEB8BF]/40 p-6 space-y-3">
              <Flame className="h-6 w-6 text-[#B69A5A]" aria-hidden="true" />
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#102D45]">
                Energy & Emissions
              </h3>
              <p className="text-sm leading-relaxed text-[#20272C]/80">
                Fresnillo tracks Scope 1, Scope 2, and selected Scope 3 greenhouse gas emissions in
                alignment with TCFD recommendations, prioritising high renewable electricity
                sourcing across Mexican mines.
              </p>
            </div>

            <div className="bg-white border border-[#AEB8BF]/40 p-6 space-y-3">
              <Leaf className="h-6 w-6 text-[#102D45]" aria-hidden="true" />
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#102D45]">
                Biodiversity & Closure
              </h3>
              <p className="text-sm leading-relaxed text-[#20272C]/80">
                Progressive land reclamation, native desert flora nurseries, wildlife corridor
                protection, and structured closure plans such as Noche Buena safeguard local
                ecosystems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Communities & Our People */}
      <section id="communities" className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="border border-[#AEB8BF]/40 p-8 space-y-4">
            <HeartHandshake className="h-6 w-6 text-[#B69A5A]" aria-hidden="true" />
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#102D45]">
              Community Relationships
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#20272C]/85">
              Fresnillo engages local communities as long-term strategic partners to maintain its
              social licence to operate. Social investments align with local priorities and the UN
              SDGs, spanning water quality infrastructure, educational scholarships, preventive
              health campaigns, and local enterprise training such as the Pro Empleo programme in
              Zacatecas.
            </p>
          </div>

          <div id="our-people" className="border border-[#AEB8BF]/40 p-8 space-y-4 bg-[#F3F5F6]">
            <Users className="h-6 w-6 text-[#102D45]" aria-hidden="true" />
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#102D45]">
              Employee Development & Culture
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#20272C]/85">
              Technical excellence starts with investing in our workforce. We foster diversity and
              inclusion in mining, offer specialised geological and engineering training, and uphold
              constructive labour relations and ethical conduct standards across all operations.
            </p>
          </div>
        </div>
      </section>

      {/* Sustainability Reporting */}
      <section id="reports" className="bg-[#F3F5F6] py-16 border-t border-[#AEB8BF]/35">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Sustainability Reporting
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold text-[#102D45]">
              ACCESS OFFICIAL ESG & HSECR DATA BOOKS
            </h2>
            <p className="mt-2 text-sm text-[#20272C]/80">
              Review audited annual sustainability disclosures, TCFD indices, and verified
              environmental metrics on the official Fresnillo plc sustainability portal.
            </p>
          </div>

          <a
            href={OFFICIAL_LINKS.sustainability}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#102D45] px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 hover:bg-[#0A1E2F] transition-colors self-start md:self-auto"
          >
            Official Sustainability Portal
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
