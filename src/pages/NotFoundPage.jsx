import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/common/PageMeta';

export function NotFoundPage() {
  return (
    <section className="py-24 md:py-32 px-5 text-center bg-[#F8F3EB]">
      <PageMeta title="Page Not Found" />
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B88970]">
        404
      </p>
      <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#493A33]">
        A dropped stitch
      </h1>
      <p className="mt-4 max-w-md mx-auto text-sm sm:text-base text-[#806D60] leading-relaxed">
        The page you&apos;re looking for seems to have wandered off. Let&apos;s
        guide you back to our handmade collections.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#493A33] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#F8F3EB] hover:bg-[#B88970] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return Home</span>
        </Link>
        <Link
          to="/shop"
          className="inline-flex items-center border border-[#D8CBB8] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#493A33] hover:border-[#493A33] transition-colors"
        >
          <span>Browse Shop</span>
        </Link>
      </div>
    </section>
  );
}
