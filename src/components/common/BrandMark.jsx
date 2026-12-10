import { Link } from 'react-router-dom';

export function BrandMark({ className = '', showIcon = true, size = 'md' }) {
  const textSize =
    size === 'lg'
      ? 'text-3xl sm:text-4xl'
      : size === 'sm'
      ? 'text-xl'
      : 'text-2xl sm:text-[26px]';

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 group focus-visible:outline-[#B88970] ${className}`}
      aria-label="Little Loops Home"
    >
      {showIcon && (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[#B88970] transition-transform duration-500 group-hover:rotate-12"
        >
          <path
            d="M8.5 14.5C6.5 14.5 5 13 5 11C5 8.5 7.2 6.5 9.8 6.5C12.8 6.5 14.5 9 14.5 12C14.5 15 16.5 17.5 19.2 17.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M15.5 9.5C17.5 9.5 19 11 19 13C19 15.5 16.8 17.5 14.2 17.5C11.2 17.5 9.5 15 9.5 12C9.5 9 7.5 6.5 4.8 6.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      )}
      <span
        className={`font-serif font-medium tracking-[-0.01em] text-[#493A33] leading-none ${textSize}`}
      >
        Little <span className="italic font-normal text-[#806D60]">Loops</span>
      </span>
    </Link>
  );
}
