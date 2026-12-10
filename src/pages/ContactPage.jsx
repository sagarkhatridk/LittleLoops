import { useState } from 'react';
import { MessageCircle, Instagram, Check, ChevronDown, Send } from 'lucide-react';
import { PageMeta } from '../components/common/PageMeta';
import { RevealSection } from '../components/common/MotionPrimitives';

const FAQS = [
  {
    q: 'Are all Little Loops pieces handmade?',
    a: 'Yes, every item showcased in our boutique is designed around traditional hand-crocheted craft, worked loop by loop.',
  },
  {
    q: 'How do I care for crochet bouquets and soft toys?',
    a: 'Keep bouquets out of harsh direct sunlight and dust gently with a soft dry brush. Soft toys and wearables can be spot-cleaned or gently hand-washed in cool water and dried flat.',
  },
  {
    q: 'Are the prices and products shown here live for checkout?',
    a: 'This website is a frontend portfolio showcase. Listed products, INR prices, and contact channels are demonstration data with no backend checkout.',
  },
  {
    q: 'Can colours be customized in future orders?',
    a: 'Our product pages preview available colour palettes to show how custom yarn shades can be selected once full ordering is connected.',
  },
];

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please share your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <>
      <PageMeta
        title="Contact"
        description="Get in touch with Little Loops. Send a note, explore FAQ, or view studio contact placeholders."
      />

      <section className="border-b border-[#E5DACE] bg-[#EFE5D8]/55 py-12 md:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <RevealSection className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B88970]">
              Get In Touch
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-[#493A33]">
              We&apos;d love to hear from you.
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#806D60] leading-relaxed">
              Have a question about a handmade creation, gifting idea, or colour
              palette? Leave us a gentle note below.
            </p>
          </RevealSection>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-[#F8F3EB]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="border border-[#E5DACE] bg-[#EFE5D8]/30 p-6 sm:p-10 rounded-sm">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#493A33]">
                  Send a studio note
                </h2>
                <p className="mt-1.5 text-xs text-[#806D60]">
                  Frontend demonstration form — no data is sent to a server.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-[#493A33] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      placeholder="e.g. Ananya"
                      className="w-full border border-[#D8CBB8] bg-[#F8F3EB] px-4 py-3 text-sm text-[#493A33] placeholder:text-[#806D60]/60 focus:border-[#B88970] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#A35244]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-[#493A33] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      placeholder="you@example.com"
                      className="w-full border border-[#D8CBB8] bg-[#F8F3EB] px-4 py-3 text-sm text-[#493A33] placeholder:text-[#806D60]/60 focus:border-[#B88970] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#A35244]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-[#493A33] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: '' });
                      }}
                      placeholder="Tell us what caught your eye..."
                      className="w-full border border-[#D8CBB8] bg-[#F8F3EB] px-4 py-3 text-sm text-[#493A33] placeholder:text-[#806D60]/60 focus:border-[#B88970] focus:outline-none resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#A35244]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 bg-[#493A33] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F8F3EB] hover:bg-[#B88970] transition-colors duration-300"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Send Message</span>
                  </button>

                  {submitted && (
                    <div
                      role="status"
                      className="mt-4 flex items-start gap-2.5 border border-[#87917A]/50 bg-[#87917A]/10 p-4 text-sm text-[#493A33]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#6B755E] mt-0.5" />
                      <p>
                        Thank you for your note! This is a frontend demo preview, so
                        your message was validated locally and not transmitted to a
                        server.
                      </p>
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* Placeholders & FAQ */}
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#493A33]">
                  Studio Channels
                </h2>
                <div className="space-y-3">
                  <div className="flex items-start gap-3.5 border border-[#E5DACE] bg-[#EFE5D8]/40 p-4 rounded-sm">
                    <MessageCircle className="h-5 w-5 text-[#87917A] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-[#493A33]">
                        WhatsApp Inquiries (Placeholder)
                      </p>
                      <p className="mt-0.5 text-xs text-[#806D60]">
                        +91 00000 00000 — Placeholder contact for future studio
                        integration.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border border-[#E5DACE] bg-[#EFE5D8]/40 p-4 rounded-sm">
                    <Instagram className="h-5 w-5 text-[#B88970] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-[#493A33]">
                        Instagram (Placeholder)
                      </p>
                      <p className="mt-0.5 text-xs text-[#806D60]">
                        @littleloops.studio — Placeholder handle for portfolio
                        presentation.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ Accordion */}
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#493A33] mb-4">
                  Frequently Asked Questions
                </h2>
                <div className="divide-y divide-[#E5DACE] border-y border-[#E5DACE]">
                  {FAQS.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={faq.q} className="py-4">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 text-left"
                        >
                          <span className="font-medium text-sm sm:text-[15px] text-[#493A33]">
                            {faq.q}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#B88970] transition-transform duration-300 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="mt-2.5 text-sm leading-relaxed text-[#806D60]">
                            {faq.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
