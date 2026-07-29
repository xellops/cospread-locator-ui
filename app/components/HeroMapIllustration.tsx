export const HeroMapIllustration = () => (
  <svg
    viewBox="0 0 800 400"
    preserveAspectRatio="xMidYMid slice"
    className="pointer-events-none absolute inset-0 h-full w-full"
    fill="none"
    aria-hidden="true"
  >
    <rect x="40" y="50" width="90" height="60" rx="6" fill="white" fillOpacity="0.06" />
    <rect x="620" y="70" width="120" height="80" rx="6" fill="white" fillOpacity="0.06" />
    <rect x="70" y="270" width="100" height="70" rx="6" fill="white" fillOpacity="0.06" />
    <rect x="560" y="260" width="80" height="90" rx="6" fill="white" fillOpacity="0.06" />

    <path
      d="M-20 300 C 150 250, 250 360, 420 300 S 650 200, 820 260"
      stroke="white"
      strokeOpacity="0.18"
      strokeWidth="2"
    />
    <path
      d="M-20 90 C 150 170, 300 30, 460 110 S 700 60, 820 100"
      stroke="white"
      strokeOpacity="0.18"
      strokeWidth="2"
    />
    <path
      d="M190 -20 C 230 110, 110 260, 210 420"
      stroke="white"
      strokeOpacity="0.18"
      strokeWidth="2"
    />
    <path
      d="M560 -20 C 520 120, 640 250, 580 420"
      stroke="white"
      strokeOpacity="0.18"
      strokeWidth="2"
    />

    <circle
      cx="400"
      cy="190"
      r="110"
      fill="none"
      stroke="white"
      strokeOpacity="0.22"
      strokeDasharray="6 6"
    />

    <path
      d="M400 156a24 24 0 0 0-24 24c0 18 24 46 24 46s24-28 24-46a24 24 0 0 0-24-24Z"
      fill="white"
      fillOpacity="0.95"
    />
    <circle cx="400" cy="181" r="9" fill="#1D40AB" />
  </svg>
);
