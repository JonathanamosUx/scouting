import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed || !emailPattern.test(trimmed)) {
      setError('Please enter a valid corporate or personal email address.');
      return;
    }
    if (!consent) {
      setError('Please confirm the demonstration privacy consent acknowledgement.');
      return;
    }

    setError(null);
    setSubmittedEmail(trimmed);
    setEmail('');
    setConsent(false);
  };

  return (
    <section className="bg-[#F3F5F6] border-t border-[#AEB8BF]/35 py-16 md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B69A5A] uppercase">
              Investor & Corporate Alerts
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#102D45]">
              STAY INFORMED
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#20272C]/80">
              Receive corporate announcements, financial updates and important company news.
            </p>
          </div>

          <div className="lg:col-span-7">
            {submittedEmail ? (
              <div
                role="status"
                className="bg-white border border-[#102D45]/25 p-6 flex items-start gap-4"
              >
                <CheckCircle2 className="h-6 w-6 text-[#102D45] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5">
                  <h3 className="font-[family-name:var(--font-heading)] text-base font-bold text-[#102D45]">
                    Frontend Demonstration Validated
                  </h3>
                  <p className="text-sm text-[#20272C]/85 leading-relaxed">
                    Input validated for <span className="font-semibold">{submittedEmail}</span>. As
                    this is an independent demonstration website without a live subscription server,
                    no personal information has been transmitted or stored.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedEmail(null)}
                    className="mt-2 text-xs font-semibold text-[#B69A5A] hover:text-[#102D45] underline"
                  >
                    Test another email address
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="bg-white border border-[#AEB8BF]/45 p-6 sm:p-8 space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <Mail
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#AEB8BF]"
                      aria-hidden="true"
                    />
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      required
                      className="w-full border border-[#AEB8BF]/60 bg-white pl-10 pr-4 py-3 text-sm text-[#20272C] placeholder:text-[#20272C]/45 focus:border-[#102D45] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#102D45] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 hover:bg-[#0A1E2F] transition-colors"
                  >
                    Subscribe
                  </button>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#20272C]/75 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#102D45]"
                  />
                  <span>
                    I acknowledge this is an independent redesign demonstration and no personal data
                    is collected or transmitted.
                  </span>
                </label>

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
