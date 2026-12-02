import { Link } from 'react-router-dom';
import { ArrowUpRight, Youtube } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/fresnilloData';

export function Footer() {
  return (
    <footer className="bg-[#102D45] text-white border-t border-[#B69A5A]/30">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand Summary */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-baseline gap-1.5">
              <span className="font-[family-name:var(--font-heading)] text-xl font-bold tracking-[0.14em] text-white">
                FRESNILLO
              </span>
              <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-wider text-[#B69A5A]">
                plc
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#AEB8BF] max-w-sm">
              Independent corporate website redesign concept inspired by Fresnillo plc — the world’s
              leading primary silver producer and one of Mexico’s largest gold producers.
            </p>
            <div className="pt-2 space-y-1.5 text-xs text-[#AEB8BF]">
              <p>Headquarters: Mexico City, Mexico</p>
              <p className="font-[family-name:var(--font-mono)] tabular-nums">
                Listings: LSE: FRES · BMV: FRES
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={OFFICIAL_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#B69A5A] hover:text-white transition-colors"
              >
                Official Website
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={OFFICIAL_LINKS.lse}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#AEB8BF] hover:text-white transition-colors"
              >
                London Stock Exchange
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={OFFICIAL_LINKS.bmv}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#AEB8BF] hover:text-white transition-colors"
              >
                Mexican Stock Exchange
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={OFFICIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Official Fresnillo plc YouTube search"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#AEB8BF] hover:text-white transition-colors"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
                YouTube
              </a>
            </div>
          </div>

          {/* About Us */}
          <div>
            <h3 className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-wider text-[#B69A5A] mb-4">
              About Us
            </h3>
            <ul className="space-y-2.5 text-sm text-[#AEB8BF]">
              <li><Link to="/about#who-we-are" className="hover:text-white transition-colors">Who We Are</Link></li>
              <li><Link to="/about#at-a-glance" className="hover:text-white transition-colors">At a Glance</Link></li>
              <li><Link to="/about#our-history" className="hover:text-white transition-colors">Our History</Link></li>
              <li><Link to="/about#our-strategy" className="hover:text-white transition-colors">Our Strategy</Link></li>
              <li><Link to="/about#leadership" className="hover:text-white transition-colors">Leadership</Link></li>
              <li><Link to="/about#governance" className="hover:text-white transition-colors">Corporate Governance</Link></li>
            </ul>
          </div>

          {/* Operations & Sustainability */}
          <div>
            <h3 className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-wider text-[#B69A5A] mb-4">
              Operations & ESG
            </h3>
            <ul className="space-y-2.5 text-sm text-[#AEB8BF]">
              <li><Link to="/operations#mining-portfolio" className="hover:text-white transition-colors">Mining Portfolio</Link></li>
              <li><Link to="/operations#exploration-projects" className="hover:text-white transition-colors">Exploration Projects</Link></li>
              <li><Link to="/operations#development-projects" className="hover:text-white transition-colors">Development Projects</Link></li>
              <li><Link to="/sustainability#health-safety" className="hover:text-white transition-colors">Health and Safety</Link></li>
              <li><Link to="/sustainability#environment" className="hover:text-white transition-colors">Environment</Link></li>
              <li><Link to="/sustainability#communities" className="hover:text-white transition-colors">Communities</Link></li>
            </ul>
          </div>

          {/* Investors */}
          <div>
            <h3 className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-wider text-[#B69A5A] mb-4">
              Investors
            </h3>
            <ul className="space-y-2.5 text-sm text-[#AEB8BF]">
              <li><Link to="/investors#investment-case" className="hover:text-white transition-colors">Investment Case</Link></li>
              <li><Link to="/investors#financial-results" className="hover:text-white transition-colors">Financial Results</Link></li>
              <li><Link to="/investors#annual-reports" className="hover:text-white transition-colors">Annual Reports</Link></li>
              <li><Link to="/investors#production-reports" className="hover:text-white transition-colors">Production Reports</Link></li>
              <li><Link to="/investors#share-information" className="hover:text-white transition-colors">Share Information</Link></li>
              <li><Link to="/investors#dividends" className="hover:text-white transition-colors">Dividends</Link></li>
            </ul>
          </div>

          {/* Media & Contact */}
          <div>
            <h3 className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-wider text-[#B69A5A] mb-4">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm text-[#AEB8BF]">
              <li><Link to="/media#latest-news" className="hover:text-white transition-colors">Latest News</Link></li>
              <li><Link to="/media#media-gallery" className="hover:text-white transition-colors">Media Gallery</Link></li>
              <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
            <div className="mt-5 pt-4 border-t border-white/10 text-xs text-[#AEB8BF] space-y-1">
              <p className="text-white font-medium">Mexico City HQ</p>
              <p className="tabular-nums">+52 (55) 5279 3000</p>
              <p className="text-white font-medium pt-1">London Investor Relations</p>
              <p className="tabular-nums">+44 (0) 20 7399 2470</p>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-white/15 space-y-3 text-xs text-[#AEB8BF]">
          <p className="leading-relaxed text-white/85">
            Disclaimer: This is an independent website demonstration created for design and
            educational purposes. It is not the official Fresnillo plc website and is not affiliated
            with or endorsed by Fresnillo plc. Figures and operational information should always be
            verified against official disclosures at{' '}
            <a
              href={OFFICIAL_LINKS.website}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              www.fresnilloplc.com
            </a>
            .
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
            <p>Independent Fresnillo plc Website Redesign Concept – 2026</p>
            <p>Demo Prototype · No Personal Data Transmitted</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
