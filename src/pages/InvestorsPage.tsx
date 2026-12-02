import { useState } from 'react';
import { ArrowUpRight, ChevronDown, FileText, Globe, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  MEDIA_ASSETS,
  OFFICIAL_LINKS,
  REPORT_DOCUMENTS,
} from '../data/fresnilloData';
import { FinancialCharts } from '../components/FinancialCharts';
import { NewsletterSection } from '../components/NewsletterSection';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';

const INVESTOR_FAQS = [
  {
    q: 'Where are Fresnillo plc shares listed?',
    a: 'Fresnillo plc shares are listed on the London Stock Exchange (LSE: FRES) and on the Mexican Stock Exchange / Bolsa Mexicana de Valores (BMV: FRES).',
  },
  {
    q: 'What is Fresnillo plc’s dividend policy framework?',
    a: 'Fresnillo plc aims to distribute sustainable dividends aligned with earnings performance, cash generation, and capital investment requirements. Exact interim and final dividend declarations are published in official RNS financial results announcements.',
  },
  {
    q: 'Where can I obtain verified financial statements and production reports?',
    a: 'All audited Annual Reports, Interim Results, and Quarterly Production Reports are published on the official Fresnillo plc Reports and Presentations archive (www.fresnilloplc.com/investor-relations/reports-and-presentations/).',
  },
  {
    q: 'How can institutional investors contact the Investor Relations team?',
    a: 'Investor enquiries can be directed to Fresnillo Management Services Ltd at 21 Upper Brook Street, London W1K 7PY, via +44 (0) 20 7399 2470 or IR@fresnilloplc.com.',
  },
];

export function InvestorsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [reportFilter, setReportFilter] = useState<string>('All');

  const filteredReports =
    reportFilter === 'All'
      ? REPORT_DOCUMENTS
      : REPORT_DOCUMENTS.filter((r) => r.category === reportFilter);

  return (
    <div>
      <PageMeta
        title="Investors"
        description="Investor relations portal featuring Fresnillo plc's investment case, verified FY 2023-2025 financial & production charts, reports archive, share information, and IR contacts."
      />

      <PageHero
        kicker="Investor Relations"
        title="DELIVERING LONG-TERM SHAREHOLDER VALUE"
        subtitle="Transparent financial reporting, disciplined capital allocation, and world-class precious metals assets in Mexico."
        image={MEDIA_ASSETS.bullionOre}
        imageAlt="Refined silver bullion bars and mineral ore specimen"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Investors' }]}
      />

      {/* Section Sub-Nav */}
      <div className="bg-[#F3F5F6] border-b border-[#AEB8BF]/35">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#102D45]">
          <a href="#investment-case" className="hover:text-[#B69A5A] transition-colors">Investment Case</a>
          <a href="#financial-results" className="hover:text-[#B69A5A] transition-colors">Financial Results</a>
          <a href="#annual-reports" className="hover:text-[#B69A5A] transition-colors">Annual & Production Reports</a>
          <a href="#announcements" className="hover:text-[#B69A5A] transition-colors">Announcements</a>
          <a href="#share-information" className="hover:text-[#B69A5A] transition-colors">Share Information</a>
          <a href="#financial-calendar" className="hover:text-[#B69A5A] transition-colors">Calendar & Dividends</a>
        </div>
      </div>

      {/* Investment Case */}
      <section id="investment-case" className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Investment Case
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
              QUALITY ASSETS, BALANCE SHEET STRENGTH & GROWTH
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01.',
                title: 'Global Silver Leadership',
                text: 'Recognised as the world’s leading primary silver producer with flagship operations in the historic Fresnillo District of Zacatecas.',
              },
              {
                num: '02.',
                title: 'Major Mexican Gold Portfolio',
                text: 'Significant gold production anchored by Herradura in Sonora alongside San Julián and Ciénega, providing balanced precious metals exposure.',
              },
              {
                num: '03.',
                title: 'Disciplined Financial Profile',
                text: 'Strong cash generation (FY 2025 EBITDA of US$2,637.0m on revenue of US$4,561.2m) supporting organic exploration and shareholder returns.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-[#F3F5F6] border border-[#AEB8BF]/35 p-6">
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#B69A5A]">
                  {item.num}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-heading)] text-lg font-bold text-[#102D45]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#20272C]/80">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Financial Results & Interactive Charts */}
      <section id="financial-results" className="bg-[#F3F5F6] py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Financial & Production Highlights
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
              MULTI-YEAR PERFORMANCE OVERVIEW
            </h2>
          </div>

          <FinancialCharts />
        </div>
      </section>

      {/* Reports Archive */}
      <section id="annual-reports" className="bg-white py-16 md:py-20">
        <div id="production-reports" className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
                Reports & Publications
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
                ANNUAL, FINANCIAL & PRODUCTION REPORTS
              </h2>
            </div>

            <div className="flex flex-wrap gap-1 bg-[#F3F5F6] p-1 border border-[#AEB8BF]/40 self-start">
              {(
                [
                  'All',
                  'Annual Reports',
                  'Financial Results',
                  'Production Reports',
                  'Sustainability Reports',
                ] as const
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setReportFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    reportFilter === cat
                      ? 'bg-[#102D45] text-white'
                      : 'text-[#20272C]/75 hover:text-[#102D45]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredReports.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between bg-[#F3F5F6] border border-[#AEB8BF]/40 p-6"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#20272C]/65">
                    <span className="font-semibold text-[#B69A5A]">{doc.category}</span>
                    <span>{doc.publishedDate}</span>
                  </div>
                  <h3 className="mt-2.5 font-[family-name:var(--font-heading)] text-lg font-bold text-[#102D45]">
                    {doc.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#20272C]/80">{doc.summary}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#AEB8BF]/30 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#20272C]/70">
                    <FileText className="h-4 w-4 text-[#102D45]" aria-hidden="true" />
                    Period: {doc.period}
                  </span>
                  <a
                    href={doc.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#102D45] uppercase hover:text-[#B69A5A] transition-colors"
                  >
                    Official Reports Portal
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Share Information, Calendar, Dividends & Announcements */}
      <section id="share-information" className="bg-[#102D45] text-white py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 bg-[#0A1E2F] border border-white/15 p-8 space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
                Share Information
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white">
                LONDON & MEXICAN STOCK EXCHANGES
              </h2>
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/15 font-[family-name:var(--font-mono)]">
                <div>
                  <p className="text-xs text-[#AEB8BF]">London Stock Exchange</p>
                  <p className="mt-1 text-xl font-bold text-white">LSE: FRES</p>
                </div>
                <div>
                  <p className="text-xs text-[#AEB8BF]">Mexican Stock Exchange</p>
                  <p className="mt-1 text-xl font-bold text-white">BMV: FRES</p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[#AEB8BF]">
                Notice: Live market price feeds are not simulated in this demonstration. Access
                authoritative real-time and delayed market quotes directly from exchange portals:
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={OFFICIAL_LINKS.lse}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#B69A5A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#977D42] transition-colors"
                >
                  London Stock Exchange
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={OFFICIAL_LINKS.bmv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-white/35 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white hover:text-[#102D45] transition-colors"
                >
                  Mexican Stock Exchange
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div
              id="financial-calendar"
              className="lg:col-span-6 bg-[#0A1E2F] border border-white/15 p-8 space-y-6"
            >
              <div id="dividends">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
                  Reporting Cycle & Dividends
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold text-white">
                  FINANCIAL CALENDAR & DISTRIBUTIONS
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#AEB8BF]">
                  Fresnillo plc follows an annual reporting cycle comprising quarterly production
                  updates (January, April, July, October), Preliminary Full-Year Results (early
                  March), Annual General Meeting (May), and Interim Half-Year Results (August).
                </p>
              </div>

              <div id="announcements" className="pt-4 border-t border-white/15 space-y-3">
                <h3 className="font-[family-name:var(--font-heading)] text-base font-bold text-white">
                  Regulatory Announcements & Dividend History
                </h3>
                <p className="text-xs leading-relaxed text-[#AEB8BF]">
                  For verified ex-dividend dates, payment dates, and RNS regulatory notices, consult
                  the official Fresnillo plc investor portal.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={OFFICIAL_LINKS.investors}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B69A5A] hover:text-white transition-colors"
                  >
                    Official Investor Relations Portal
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <Link
                    to="/media"
                    className="text-xs font-semibold text-white/85 hover:text-white underline"
                  >
                    Browse News Summaries
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investor FAQs & IR Contact */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Investor FAQs
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#102D45]">
              FREQUENTLY ASKED QUESTIONS
            </h2>

            <div className="mt-6 divide-y divide-[#AEB8BF]/40 border-y border-[#AEB8BF]/40">
              {INVESTOR_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="py-4">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left font-[family-name:var(--font-heading)] text-sm sm:text-base font-bold text-[#102D45]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#B69A5A]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm leading-relaxed text-[#20272C]/80">{faq.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#F3F5F6] border border-[#AEB8BF]/40 p-8 space-y-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
                Investor Relations Contact
              </p>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#102D45]">
                LONDON INVESTOR RELATIONS OFFICE
              </h3>
              <p className="text-sm text-[#20272C]/85">
                Fresnillo Management Services Ltd
                <br />
                21 Upper Brook Street
                <br />
                London W1K 7PY, United Kingdom
              </p>
              <div className="space-y-2 text-sm text-[#20272C]/85 pt-2 border-t border-[#AEB8BF]/35">
                <p className="flex items-center gap-2 tabular-nums">
                  <Phone className="h-4 w-4 text-[#B69A5A]" aria-hidden="true" />
                  +44 (0) 20 7399 2470
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#B69A5A]" aria-hidden="true" />
                  IR@fresnilloplc.com
                </p>
                <p className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-[#B69A5A]" aria-hidden="true" />
                  <a
                    href={OFFICIAL_LINKS.investors}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#102D45]"
                  >
                    www.fresnilloplc.com/investor-relations/
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
