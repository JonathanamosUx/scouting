import { ArrowRight, ArrowUpRight, Compass, Layers, Pickaxe, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  COMPANY_KEY_STATS,
  HISTORICAL_MILESTONES,
  LEADERSHIP_PROFILES,
  MEDIA_ASSETS,
  OFFICIAL_LINKS,
} from '../data/fresnilloData';
import { NewsletterSection } from '../components/NewsletterSection';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { ResilientImage } from '../components/ResilientImage';

export function AboutPage() {
  return (
    <div>
      <PageMeta
        title="About Us"
        description="Learn about Fresnillo plc's corporate purpose, heritage since 1887, business model, strategic pillars, leadership, and governance framework."
      />

      <PageHero
        kicker="About Us"
        title="WHO WE ARE & OUR HERITAGE"
        subtitle="A leading precious metals group based in Mexico, recognised as the world's leading primary silver producer and one of Mexico's largest gold producers."
        image={MEDIA_ASSETS.undergroundSilver}
        imageAlt="Underground silver mining drift in Mexico"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* Section Sub-Nav */}
      <div className="bg-[#F3F5F6] border-b border-[#AEB8BF]/35">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#102D45]">
          <a href="#who-we-are" className="hover:text-[#B69A5A] transition-colors">Who We Are</a>
          <a href="#at-a-glance" className="hover:text-[#B69A5A] transition-colors">At a Glance</a>
          <a href="#our-history" className="hover:text-[#B69A5A] transition-colors">Our History</a>
          <a href="#our-strategy" className="hover:text-[#B69A5A] transition-colors">Our Strategy</a>
          <a href="#business-model" className="hover:text-[#B69A5A] transition-colors">Business Model</a>
          <a href="#leadership" className="hover:text-[#B69A5A] transition-colors">Leadership</a>
          <a href="#governance" className="hover:text-[#B69A5A] transition-colors">Corporate Governance</a>
        </div>
      </div>

      {/* Who We Are & Purpose */}
      <section id="who-we-are" className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
                Corporate Overview
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
                TO CONTRIBUTE TO THE WELLBEING OF PEOPLE THROUGH THE SUSTAINABLE MINING OF SILVER
                AND GOLD
              </h2>
              <p className="text-base leading-relaxed text-[#20272C]/85">
                Fresnillo plc is headquartered in Mexico City and listed on both the London Stock
                Exchange (FTSE constituent, ticker: FRES) and the Mexican Stock Exchange (BMV:
                FRES). Tracing its operational lineage to Industrias Peñoles in 1887, the Group
                encompasses the full mining value chain: mineral exploration, project development,
                mine construction, and large-scale precious metals extraction.
              </p>
              <p className="text-base leading-relaxed text-[#20272C]/85">
                All producing mines and advanced development assets are concentrated in Mexico,
                leveraging centuries of regional geological expertise, long-standing community
                relationships, and disciplined capital management.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="h-full min-h-[280px] overflow-hidden bg-[#102D45]">
                <ResilientImage
                  src={MEDIA_ASSETS.bullionOre}
                  alt="Refined silver bullion bars and natural precious metal ore"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* At a Glance */}
      <section id="at-a-glance" className="bg-[#102D45] text-white py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              At a Glance
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-white">
              KEY CORPORATE FOUNDATIONS
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {COMPANY_KEY_STATS.map((stat) => (
              <div key={stat.label} className="border-t border-white/20 pt-5">
                <p className="font-[family-name:var(--font-heading)] text-4xl font-bold text-[#B69A5A] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-white">
                  {stat.label}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#AEB8BF]">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Historical Timeline */}
      <section id="our-history" className="bg-[#F3F5F6] py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Our History
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
              MILESTONES OF MINING HERITAGE
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#20272C]/80">
              Key historical milestones verified from corporate and public company disclosures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HISTORICAL_MILESTONES.map((milestone) => (
              <div
                key={milestone.year}
                className="bg-white border border-[#AEB8BF]/40 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-[family-name:var(--font-mono)] text-2xl font-bold text-[#B69A5A] tabular-nums">
                    {milestone.year}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-heading)] text-lg font-bold text-[#102D45]">
                    {milestone.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#20272C]/80">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Strategy & Business Model */}
      <section id="our-strategy" className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
                Our Strategy
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
                FOUR STRATEGIC PILLARS
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Pickaxe,
                  title: 'Operational Excellence',
                  desc: 'Optimising recoveries, grade control, equipment utilisation, and unit costs across underground and open-pit mines.',
                },
                {
                  icon: Compass,
                  title: 'Growth & Exploration',
                  desc: 'Maintaining a robust exploration pipeline in silver and gold districts to replace reserves and deliver organic growth.',
                },
                {
                  icon: Layers,
                  title: 'Financial Discipline',
                  desc: 'Prudent balance sheet management, disciplined capital allocation, and sustainable returns across metal price cycles.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Sustainable Development',
                  desc: 'Safeguarding workforce health and safety, minimising environmental footprint, and fostering shared community prosperity.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="border border-[#AEB8BF]/40 p-6 bg-[#F3F5F6]">
                    <Icon className="h-5 w-5 text-[#B69A5A]" aria-hidden="true" />
                    <h3 className="mt-4 font-[family-name:var(--font-heading)] text-base font-bold text-[#102D45]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#20272C]/80">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div id="business-model" className="pt-10 border-t border-[#AEB8BF]/35">
            <div className="max-w-3xl mb-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
                Our Business Model
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
                INTEGRATED PRECIOUS METALS VALUE CHAIN
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  step: '01. Exploration',
                  text: 'Targeted geological mapping and core drilling around established mining districts and high-potential greenfield belts in Mexico.',
                },
                {
                  step: '02. Development',
                  text: 'Rigorous engineering studies, feasibility evaluations, permitting, and capital construction of mines and beneficiation plants.',
                },
                {
                  step: '03. Mining & Processing',
                  text: 'Safe extraction and metallurgical recovery producing silver-gold concentrates and doré bars.',
                },
                {
                  step: '04. Shared Value & Closure',
                  text: 'Responsible commercial distribution, community investment, and progressive land rehabilitation through mine closure.',
                },
              ].map((stage) => (
                <div key={stage.step} className="bg-white border border-[#AEB8BF]/40 p-6">
                  <p className="font-[family-name:var(--font-heading)] text-sm font-bold text-[#102D45]">
                    {stage.step}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#20272C]/80">{stage.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Corporate Governance */}
      <section id="leadership" className="bg-[#F3F5F6] py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Leadership
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
              BOARD & EXECUTIVE LEADERSHIP
            </h2>
            <p className="mt-3 text-sm text-[#20272C]/75 max-w-2xl">
              Verified executive and board leadership highlights. Consult official corporate
              governance filings for the full Board of Directors and Executive Committee roster.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {LEADERSHIP_PROFILES.map((leader) => (
                <div key={leader.name} className="bg-white border border-[#AEB8BF]/40 p-6 space-y-2">
                  <p className="text-xs font-semibold tracking-wider text-[#B69A5A] uppercase">
                    {leader.role}
                  </p>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#102D45]">
                    {leader.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#20272C]/80">{leader.bio}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="governance" className="bg-[#102D45] text-white p-8 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
                  Corporate Governance
                </p>
                <h3 className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-bold text-white">
                  UK CORPORATE GOVERNANCE CODE ALIGNMENT
                </h3>
                <p className="text-sm leading-relaxed text-[#AEB8BF]">
                  As a London-listed public company, Fresnillo plc maintains dedicated Board
                  Committees overseeing Audit, Nominations, Remuneration, and Health, Safety,
                  Environment & Community Relations (HSECR), upholding transparency and ethical
                  conduct across all operations.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                <a
                  href={OFFICIAL_LINKS.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#B69A5A] px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#977D42] transition-colors"
                >
                  Official Governance Docs
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/investors"
                  className="inline-flex items-center gap-2 border border-white/40 px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-white hover:text-[#102D45] transition-colors"
                >
                  Investor Portal
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
