import { ArrowUpRight, Award, Compass, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MEDIA_ASSETS, OFFICIAL_LINKS } from '../data/fresnilloData';
import { NewsletterSection } from '../components/NewsletterSection';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { ResilientImage } from '../components/ResilientImage';

export function CareersPage() {
  return (
    <div>
      <PageMeta
        title="Careers"
        description="Learn about working at Fresnillo plc, workplace culture, professional engineering development, health and safety, and official recruitment channels."
      />

      <PageHero
        kicker="Careers"
        title="BUILD YOUR FUTURE WITH FRESNILLO"
        subtitle="Explore opportunities to work with a team committed to operational excellence, professional development and responsible mining."
        image={MEDIA_ASSETS.engineersSafety}
        imageAlt="Mexican mining engineers and geologists collaborating outdoors on site"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Careers' }]}
      />

      {/* Working at Fresnillo */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Working at Fresnillo
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
              TECHNICAL EXCELLENCE & PURPOSE-DRIVEN TEAMS
            </h2>
            <p className="text-base leading-relaxed text-[#20272C]/85">
              Across our underground and open-pit mines in Zacatecas, Chihuahua, Durango, and
              Sonora — as well as corporate offices in Mexico City and London — our teams unite
              geologists, mining engineers, metallurgists, environmental specialists, and corporate
              professionals.
            </p>
            <p className="text-base leading-relaxed text-[#20272C]/85">
              We cultivate a respectful, ethical, and merit-based workplace where technical
              capability grows alongside a shared commitment to safety and community wellbeing.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#102D45]">
              <ResilientImage
                src={MEDIA_ASSETS.undergroundSilver}
                alt="Technical mining personnel operating modern underground equipment"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Four Workplace Pillars */}
      <section className="bg-[#F3F5F6] py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Culture & Development
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
              OUR WORKPLACE COMMITMENTS
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'Safety First',
                desc: 'Comprehensive protective equipment standards, critical risk controls, and active workforce safety leadership at every site.',
              },
              {
                icon: Compass,
                title: 'Career Development',
                desc: 'Structured technical training, mentoring programmes, and progression paths across operations, geology, and management.',
              },
              {
                icon: HeartHandshake,
                title: 'Inclusion & Diversity',
                desc: 'Promoting equal opportunity, women in mining initiatives, and inclusive team environments across Mexico.',
              },
              {
                icon: Award,
                title: 'Ethics & Integrity',
                desc: 'Guided by a clear Code of Conduct emphasising transparency, human rights respect, and accountability.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-white border border-[#AEB8BF]/40 p-6 space-y-3">
                  <Icon className="h-6 w-6 text-[#B69A5A]" aria-hidden="true" />
                  <h3 className="font-[family-name:var(--font-heading)] text-base font-bold text-[#102D45]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#20272C]/80">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Official Recruitment Channels (No Fake Job Vacancies) */}
      <section className="bg-[#102D45] text-white py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Official Recruitment Information
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-white">
              APPLY THROUGH VERIFIED OFFICIAL CHANNELS
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#AEB8BF]">
              As an independent design demonstration, this site does not host fabricated job
              vacancies. Prospective applicants should consult Fresnillo plc’s official corporate
              people portal for legitimate recruitment announcements.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 shrink-0">
            <a
              href={OFFICIAL_LINKS.careers}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#B69A5A] px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#977D42] transition-colors"
            >
              Official People Portal
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-white/40 px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase hover:bg-white hover:text-[#102D45] transition-colors"
            >
              Corporate Contacts
            </Link>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
