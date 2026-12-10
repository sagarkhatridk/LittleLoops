import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { RevealSection } from '../common/MotionPrimitives';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | error | success

  const handleSubmit = (e) => {
    e.preventDefault();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!isValid) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <section className="py-16 md:py-24 bg-[#EFE5D8]/70 border-t border-[#E5DACE]">
      <div className="mx-auto max-w-2xl px-5 sm:px-8 text-center">
        <RevealSection>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B88970]">
            Studio Notes
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#493A33]">
            Stay in our little loop.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#806D60] leading-relaxed">
            Get inspired by handmade creations, new collections and little updates
            from our studio.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 mx-auto max-w-md"
          >
            <div className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="home-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="home-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Enter your email address"
                className="flex-1 border border-[#D8CBB8] bg-[#F8F3EB] px-4 py-3 text-sm text-[#493A33] placeholder:text-[#806D60]/70 focus:border-[#B88970] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#493A33] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F8F3EB] hover:bg-[#B88970] transition-colors duration-300"
              >
                <span>Subscribe</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {status === 'error' && (
              <p className="mt-3 text-xs text-[#A35244]">
                Please enter a valid email address.
              </p>
            )}
            {status === 'success' && (
              <p className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs text-[#6B755E]">
                <Check className="h-3.5 w-3.5" />
                <span>
                  You&apos;re in the loop! (Demo confirmation — no email was sent.)
                </span>
              </p>
            )}
          </form>
        </RevealSection>
      </div>
    </section>
  );
}
