type BrandLogoProps = {
  variant?: "wordmark" | "mark";
  className?: string;
};

export function BrandLogo({ variant = "wordmark", className }: BrandLogoProps) {
  const markOnly = variant === "mark";

  return (
    <svg
      className={className}
      viewBox={markOnly ? "0 0 48 48" : "0 0 228 48"}
      role="img"
      aria-label="Cheezy Bites"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="24" cy="24" r="22.5" fill="#FFD21A" />
      <path d="M10.5 21.4c1.4-6.1 6.7-10.1 13.5-10.1s12.1 4 13.5 10.1h-27Z" fill="#8C401F" />
      <path d="M12 22.1h24v3.6H12z" fill="#FFF9E6" />
      <path d="m12 25.7 4 1.5 3.2-1.5 3.1 1.5 3.5-1.5 3.1 1.5 3.1-1.5 2 1.1v3.2H12z" fill="#F15B25" />
      <path d="M12.2 31h23.6c-1.5 4.1-5.7 6.3-11.8 6.3s-10.3-2.2-11.8-6.3Z" fill="#8C401F" />
      <circle cx="19" cy="16.3" r="1" fill="#FFE641" />
      <circle cx="24" cy="14.7" r="1" fill="#FFE641" />
      <circle cx="29" cy="16.3" r="1" fill="#FFE641" />
      {!markOnly && (
        <>
          <text x="54" y="22" fill="#3A2014" fontFamily="Montserrat,Arial,sans-serif" fontSize="17" fontWeight="800" letterSpacing=".15">CHEEZY</text>
          <text x="54" y="41" fill="#3A2014" fontFamily="Montserrat,Arial,sans-serif" fontSize="21" fontWeight="800" letterSpacing="-.35">BITES</text>
          <path d="M132 29h89" stroke="#F15B25" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
