import React from 'react';

/**
 * Brand wordmark matching Logo.jpeg:
 * slanted lowercase geometric "pulaa" in white + custom infinity "∞" (double-o) in lime (#B8F500),
 * locked to a single non-wrapping line.
 */
export default function BrandLogo({ className = '', size = 'md' }) {
  const textSize =
    size === 'lg'
      ? 'text-3xl'
      : size === 'sm'
      ? 'text-xl'
      : 'text-2xl sm:text-[26px]';

  return (
    <span
      className={`inline-flex items-baseline whitespace-nowrap flex-nowrap shrink-0 select-none leading-none ${textSize} ${className}`}
      aria-label="PULAAOO"
    >
      <span className="font-sans font-extrabold lowercase tracking-[-0.04em] text-white group-hover:text-[#B8F500] transition-colors inline-block -skew-x-[12deg] leading-none">
        pulaa
      </span>
      <svg
        viewBox="3 3 58 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[1.24em] h-[0.56em] ml-[0.06em] text-[#B8F500] shrink-0 -skew-x-[12deg] transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        <path
          d="M17.5 6.5C11.7 6.5 7 10.75 7 16C7 21.25 11.7 25.5 17.5 25.5C23.6 25.5 27.9 20.6 32 16C36.1 11.4 40.4 6.5 46.5 6.5C52.3 6.5 57 10.75 57 16C57 21.25 52.3 25.5 46.5 25.5C40.4 25.5 36.1 20.6 32 16C27.9 11.4 23.6 6.5 17.5 6.5Z"
          stroke="currentColor"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
