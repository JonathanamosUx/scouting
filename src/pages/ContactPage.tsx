import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { MEDIA_ASSETS, OFFICIAL_CONTACTS } from '../data/fresnilloData';
import { MexicoOperationsMap } from '../components/MexicoOperationsMap';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('General Corporate Enquiries');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      setError('Please provide your full name.');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    if (message.trim().length < 15) {
      setError('Please enter a message of at least 15 characters.');
      return;
    }
    if (!consent) {
      setError('Please confirm that you understand this is a frontend demonstration form.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <div>
      <PageMeta
        title="Contact"
        description="Verified corporate headquarters in Mexico City, London Investor Relations office, sustainability, media, and general enquiry channels."
      />

      <PageHero
        kicker="Contact Us"
        title="CORPORATE OFFICES & ENQUIRIES"
        subtitle="Connect with Fresnillo plc corporate headquarters in Mexico City and investor relations in London."
        image={MEDIA_ASSETS.processingPlant}
        imageAlt="Modern mining corporate processing complex in Mexico"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      {/* Five Structured Contact Sections */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Verified Corporate Directory
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
              OFFICES & DEPARTMENT CONTACTS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OFFICIAL_CONTACTS.map((office) => (
              <div
                key={office.id}
                className="flex flex-col justify-between bg-[#F3F5F6] border border-[#AEB8BF]/40 p-6 space-y-5"
              >
                <div className="space-y-3">
                  <p className="text-xs font-semibold tracking-wider text-[#B69A5A] uppercase">
                    {office.entity}
                  </p>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#102D45]">
                    {office.title}
                  </h3>

                  <div className="flex items-start gap-2.5 text-sm text-[#20272C]/85">
                    <MapPin className="h-4 w-4 text-[#102D45] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      {office.address.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>

                  <p className="flex items-center gap-2.5 text-sm text-[#20272C]/85 tabular-nums">
                    <Phone className="h-4 w-4 text-[#102D45] shrink-0" aria-hidden="true" />
                    {office.phone}
                  </p>

                  <p className="flex items-center gap-2.5 text-sm text-[#20272C]/85">
                    <Mail className="h-4 w-4 text-[#102D45] shrink-0" aria-hidden="true" />
                    {office.email}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#AEB8BF]/35">
                  <a
                    href={office.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#102D45] uppercase hover:text-[#B69A5A] transition-colors"
                  >
                    Official Contact Resource
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Demonstration */}
      <section className="bg-[#F3F5F6] py-16 md:py-20 border-t border-[#AEB8BF]/35">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Enquiry Form Demonstration
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
              SUBMIT AN ENQUIRY (DEMO)
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#20272C]/80">
              This interactive form demonstrates frontend validation, department routing, and
              accessible feedback states. No backend mail server is connected in this prototype, and
              no personal information is sent or stored.
            </p>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div role="status" className="bg-white border border-[#102D45]/30 p-8 space-y-3">
                <div className="flex items-center gap-3 text-[#102D45]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold">
                    Demonstration Form Validated
                  </h3>
                </div>
                <p className="text-sm text-[#20272C]/85 leading-relaxed">
                  Thank you, <span className="font-semibold">{name}</span>. Your sample enquiry for{' '}
                  <span className="font-semibold">{department}</span> passed client-side validation.
                  Because this is an independent redesign demonstration without a backend server,
                  no message was transmitted.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                    setConsent(false);
                  }}
                  className="bg-[#102D45] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0A1E2F] transition-colors"
                >
                  Reset Demonstration Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="bg-white border border-[#AEB8BF]/45 p-6 sm:p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#102D45] uppercase tracking-wide mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full border border-[#AEB8BF]/60 px-3.5 py-2.5 text-sm text-[#20272C] focus:border-[#102D45] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#102D45] uppercase tracking-wide mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full border border-[#AEB8BF]/60 px-3.5 py-2.5 text-sm text-[#20272C] focus:border-[#102D45] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-department"
                    className="block text-xs font-semibold text-[#102D45] uppercase tracking-wide mb-1.5"
                  >
                    Department
                  </label>
                  <select
                    id="contact-department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full border border-[#AEB8BF]/60 bg-white px-3.5 py-2.5 text-sm text-[#20272C] focus:border-[#102D45] focus:outline-none"
                  >
                    {OFFICIAL_CONTACTS.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#102D45] uppercase tracking-wide mb-1.5"
                  >
                    Enquiry Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Enter your enquiry details..."
                    className="w-full border border-[#AEB8BF]/60 px-3.5 py-2.5 text-sm text-[#20272C] focus:border-[#102D45] focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#20272C]/75 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#102D45]"
                  />
                  <span>
                    I understand this is a static frontend demonstration and no personal data is
                    transmitted to Fresnillo plc.
                  </span>
                </label>

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="bg-[#102D45] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#0A1E2F] transition-colors"
                >
                  Validate Enquiry (Demo)
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Operations Map */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Geographic Footprint
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold text-[#102D45]">
              MEXICO HEADQUARTERS & OPERATING UNITS
            </h2>
          </div>
          <MexicoOperationsMap />
        </div>
      </section>
    </div>
  );
}
