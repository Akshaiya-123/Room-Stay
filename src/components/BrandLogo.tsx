import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showDescriptor?: boolean;
  href?: string;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  showDescriptor = false,
  href = "/",
  className = "",
}: BrandLogoProps) {
  const textColor = variant === "light" ? "text-ivory" : "text-forest";
  const subColor = variant === "light" ? "text-gold/90" : "text-botanical";
  const strokeColor = variant === "light" ? "#D3B98C" : "#183D32";

  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 focus-visible:outline-gold ${className}`}
      aria-label="MIST & MOSS Home"
    >
      <svg
        width="32"
        height="26"
        viewBox="0 0 36 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-500 group-hover:scale-105"
      >
        <path
          d="M2 24L11.5 9L18 18.5L24.5 7L34 24"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 24C12.5 21.5 23.5 21.5 29 24"
          stroke="#D3B98C"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="24.5" cy="3.5" r="1.3" fill="#D3B98C" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg sm:text-xl font-medium tracking-[0.18em] uppercase ${textColor}`}
        >
          MIST <span className="text-gold font-normal">&amp;</span> MOSS
        </span>
        {showDescriptor && (
          <span
            className={`mt-1 font-sans text-[10px] tracking-[0.26em] uppercase ${subColor}`}
          >
            A Curated Stay Experience
          </span>
        )}
      </div>
    </Link>
  );
}
