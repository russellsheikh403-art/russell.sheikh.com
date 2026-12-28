interface SignatureMarkProps {
  className?: string;
  animated?: boolean;
}

export function SignatureMark({
  className = 'w-36 h-9',
  animated = false,
}: SignatureMarkProps) {
  return (
    <svg
      viewBox="0 0 180 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        pathLength={100}
        d="M8 31C14 14 23 8 27 8C30 8 25 22 18 27C28 24 41 18 46 21C49 23 41 31 36 32C46 29 58 21 64 19C68 18 61 28 57 31C64 29 74 22 81 20C85 19 79 29 76 31C86 27 101 18 112 16C116 15 109 27 104 31C114 28 135 20 156 17C162 16 168 15 172 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? 'animate-signature-draw' : undefined}
      />
      <path
        pathLength={100}
        d="M20 35C48 30 92 27 148 27"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.55"
        className={animated ? 'animate-signature-draw' : undefined}
        style={animated ? { animationDelay: '1.15s' } : undefined}
      />
    </svg>
  );
}

export function CircularStamp({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <div className={`relative ${className} select-none`} aria-hidden="true">
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full animate-slow-spin"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <path
            id="stampCirclePath"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill="#e8d9c5"
          fontSize="9.2"
          fontWeight="600"
          letterSpacing="2.4"
          className="font-sans"
        >
          <textPath href="#stampCirclePath" startOffset="0%">
            VIDEO EDITING · COLOR GRADING ·
          </textPath>
        </text>
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 text-[#c2413a] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        fill="currentColor"
      >
        <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
      </svg>
    </div>
  );
}
