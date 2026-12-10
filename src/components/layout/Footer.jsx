import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, ArrowRight, Check } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';
import { categories } from '../../data/categories';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | error | success

  const handleSubscribe = (e) => {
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
    <footer className="border-t border-[#E5DACE] bg-[#EFE5D8] text-[#493A33]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandMark size="lg" />
            <p className="max-w-sm text-sm leading-relaxed text-[#806D60]">
              Thoughtfully handmade crochet pieces that bring warmth, beauty and
              happiness to everyday life.
            </p>
            <div className="flex flex-col gap-2.5 pt-1 text-sm text-[#806D60]">
              <a
                href="#instagram-placeholder"
                onClick={(e) => e.preventDefault()}
                className="inline-flex items-center gap-2 hover:text-[#B88970] transition-colors w-fit"
              >
                <Instagram className="h-4 w-4 text-[#B88970]" />
                <span>@littleloops.studio (placeholder)</span>
              </a>
              <a
                href="mailto:hello@littleloops.example"
                className="inline-flex items-center gap-2 hover:text-[#B88970] transition-colors w-fit"
              >
                <Mail className="h-4 w-4 text-[#B88970]" />
                <span>hello@littleloops.example (placeholder)</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#493A33]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#806D60]">
              <li>
                <Link to="/" className="hover:text-[#493A33] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-[#493A33] transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link
                  to="/collections"
                  className="hover:text-[#493A33] transition-colors"
                >
                  Collections
                </Link>
              </li>
              <li>
                <Link
                  to="/our-story"
                  className="hover:text-[#493A33] transition-colors"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#493A33] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Shop Categories */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#493A33]">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-[#806D60]">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/collections/${cat.slug}`}
                    className="hover:text-[#493A33] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Presentation */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#493A33]">
              Stay in our little loop
            </h3>
            <p className="text-sm leading-relaxed text-[#806D60]">
              Receive notes on seasonal crochet drops, gift ideas, and quiet studio
              updates.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="space-y-2.5">
              <div className="flex border border-[#D8CBB8] bg-[#F8F3EB] focus-within:border-[#B88970] transition-colors">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Your email address"
                  className="w-full bg-transparent px-3.5 py-2.5 text-sm text-[#493A33] placeholder:text-[#806D60]/70 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="shrink-0 bg-[#493A33] px-4 text-[#F8F3EB] hover:bg-[#B88970] transition-colors flex items-center justify-center"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              {status === 'error' && (
                <p className="text-xs text-[#A35244]">
                  Please enter a valid email address.
                </p>
              )}
              {status === 'success' && (
                <p className="inline-flex items-center gap-1.5 text-xs text-[#6B755E]">
                  <Check className="h-3.5 w-3.5" />
                  <span>Thank you for joining our little loop (demo preview).</span>
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#DFD2C3] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#806D60]">
          <p>
            &copy; {new Date().getFullYear()} Little Loops. Little things, made with
            love.
          </p>
          <p>
            Portfolio showcase — demonstration products, prices, and contact
            placeholders.
          </p>
        </div>
      </div>
    </footer>
  );
}
