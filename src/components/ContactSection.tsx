import { FormEvent, RefObject, useState } from 'react';
import { ArrowUpRight, Check, Copy, Loader2, Send } from 'lucide-react';

interface ContactSectionProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const CONTACT_EMAIL = 'bytheizeek@gmail.com';
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mpprkoel';

const PROJECT_TYPES = [
  'Brand Identity & Logo System',
  'Editorial / Promotional Poster',
  'Social Media & Launch Campaign',
  'Photo Manipulation & Art Direction',
  'Full Visual Direction',
];

// Update these URLs if any social handle differs from @theizeek
const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com/theizeek' },
  { label: 'Behance', href: 'https://behance.net/theizeek' },
  { label: 'Telegram', href: 'https://t.me/theizeek' },
];

export function ContactSection({ nameInputRef }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<{
    name: string;
    email: string;
    projectType: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg('Please fill in your name, email, and project brief.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          projectType,
          message: trimmedMessage,
        }),
      });

      if (response.ok) {
        setSubmittedInfo({
          name: trimmedName,
          email: trimmedEmail,
          projectType,
        });
        setName('');
        setEmail('');
        setProjectType(PROJECT_TYPES[0]);
        setMessage('');
      } else {
        let serverError =
          'Something went wrong sending your inquiry. Please try again or email directly.';
        try {
          const data = (await response.json()) as {
            errors?: Array<{ message?: string }>;
            error?: string;
          };
          if (data?.errors && data.errors.length > 0 && data.errors[0].message) {
            serverError = data.errors.map((err) => err.message).filter(Boolean).join(' ');
          } else if (data?.error) {
            serverError = data.error;
          }
        } catch {
          // Ignore JSON parse errors on non-JSON error responses
        }
        setErrorMsg(serverError);
      }
    } catch {
      setErrorMsg(
        'Network error—could not send your inquiry. Please check your connection or email bytheizeek@gmail.com directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setProjectType(PROJECT_TYPES[0]);
    setMessage('');
    setErrorMsg(null);
    setSubmittedInfo(null);
  };

  return (
    <section
      id="contact"
      className="border-t border-white/[0.08] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Links & Copy Email */}
          <div className="reveal-up flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs text-[#E2FF00]">
                Commissions &amp; Collaborations
              </p>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F5F5] text-balance">
                Let’s shape your next visual system.
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#888888]">
                Taking on select brand identity, poster design, and campaign art
                direction commissions. Share your timeline or reach out directly.
              </p>

              {/* Copy Email Button + Toast */}
              <div className="mt-8">
                <p className="font-mono text-[11px] text-[#888888]">
                  Direct Email
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[44px] items-center gap-3 rounded-full border border-white/[0.08] bg-[#141414] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors duration-200 hover:border-[#E2FF00] hover:text-[#E2FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2FF00] cursor-pointer"
                  >
                    <span className="font-mono">{CONTACT_EMAIL}</span>
                    {copied ? (
                      <Check className="h-4 w-4 text-[#E2FF00]" />
                    ) : (
                      <Copy className="h-4 w-4 text-[#888888]" />
                    )}
                  </button>

                  {copied && (
                    <span
                      role="status"
                      aria-live="polite"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E2FF00] px-3.5 py-1.5 font-mono text-xs font-medium text-[#0A0A0A]"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Copied!
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Social Channels */}
            <div className="mt-12 border-t border-white/[0.08] pt-6">
              <p className="font-mono text-[11px] text-[#888888]">
                Channels
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-6">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:text-[#E2FF00]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#888888] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E2FF00]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Minimal Project Inquiry Form */}
          <div className="reveal-up lg:col-span-7">
            <div className="h-full rounded-2xl border border-white/[0.08] bg-[#141414] p-6 sm:p-8 lg:p-10">
              {submittedInfo ? (
                <div className="flex h-full min-h-[360px] flex-col items-start justify-center space-y-5">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E2FF00] text-[#0A0A0A]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F5F5]">
                    Inquiry sent, {submittedInfo.name.split(' ')[0]}.
                  </h3>
                  <p className="max-w-md text-[15px] leading-relaxed text-[#888888]">
                    Your brief for{' '}
                    <span className="text-[#F5F5F5]">{submittedInfo.projectType}</span> has been
                    delivered. Expect a response at{' '}
                    <span className="font-mono text-[#F5F5F5]">{submittedInfo.email}</span> within
                    24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/[0.12] px-5 py-2.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#E2FF00] hover:text-[#E2FF00] cursor-pointer"
                  >
                    Send Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                    <h3 className="font-display text-xl font-bold text-[#F5F5F5]">
                      Project Inquiry Brief
                    </h3>
                    <span className="font-mono text-xs text-[#888888]">
                      24h Response
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block font-mono text-xs text-[#888888]"
                      >
                        Your Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="inquiry-name"
                        name="name"
                        type="text"
                        required
                        disabled={isSubmitting}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name"
                        className="mt-2 w-full min-h-[44px] rounded-xl border border-white/[0.08] bg-[#0A0A0A] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#555555] transition-colors focus:border-[#E2FF00] focus:outline-none disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block font-mono text-xs text-[#888888]"
                      >
                        Email Address
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        required
                        disabled={isSubmitting}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 w-full min-h-[44px] rounded-xl border border-white/[0.08] bg-[#0A0A0A] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#555555] transition-colors focus:border-[#E2FF00] focus:outline-none disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-type"
                      className="block font-mono text-xs text-[#888888]"
                    >
                      Project Type
                    </label>
                    <select
                      id="inquiry-type"
                      name="projectType"
                      disabled={isSubmitting}
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="mt-2 w-full min-h-[44px] rounded-xl border border-white/[0.08] bg-[#0A0A0A] px-4 py-2.5 text-sm text-[#F5F5F5] transition-colors focus:border-[#E2FF00] focus:outline-none disabled:opacity-60"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-[#141414]">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block font-mono text-xs text-[#888888]"
                    >
                      Project Scope &amp; Timeline
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      rows={4}
                      required
                      disabled={isSubmitting}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your brand, deliverables, and ideal launch window..."
                      className="mt-2 w-full rounded-xl border border-white/[0.08] bg-[#0A0A0A] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#555555] transition-colors focus:border-[#E2FF00] focus:outline-none resize-none disabled:opacity-60"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="font-mono text-xs text-[#FF5500]"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
                    <span className="font-mono text-xs text-[#888888]">
                      Worldwide remote commissions
                    </span>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#E2FF00] px-7 py-3 text-sm font-semibold text-[#0A0A0A] whitespace-nowrap transition-transform duration-200 ease-editorial hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Inquiry</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
