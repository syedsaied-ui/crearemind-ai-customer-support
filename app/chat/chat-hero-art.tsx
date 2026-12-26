export function ChatHeroArt() {
  return (
    <svg className="chat-hero-art" viewBox="0 0 240 142" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="hero-back" x1="59" y1="28" x2="165" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A7B5FF" /><stop offset="1" stopColor="#6378E4" />
        </linearGradient>
        <linearGradient id="hero-front" x1="88" y1="45" x2="181" y2="121" gradientUnits="userSpaceOnUse">
          <stop stopColor="#668EFF" /><stop offset="1" stopColor="#3455CC" />
        </linearGradient>
        <linearGradient id="hero-glow" x1="40" y1="0" x2="200" y2="142" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DCE5FF" /><stop offset="1" stopColor="#E9DFFF" />
        </linearGradient>
        <filter id="hero-shadow" x="35" y="9" width="178" height="138" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <ellipse cx="120" cy="72" rx="94" ry="54" fill="url(#hero-glow)" opacity=".75" />
      <ellipse cx="120" cy="72" rx="111" ry="64" stroke="#C7D4F5" strokeDasharray="3 6" />
      <path d="M65 42c0-9 7-16 16-16h59c9 0 16 7 16 16v27c0 9-7 16-16 16h-35L90 96V85h-9c-9 0-16-7-16-16V42Z" fill="url(#hero-back)" stroke="#7187EA" strokeWidth="1.5" />
      <path d="M78 42h49M78 51h35" stroke="#EAF0FF" strokeWidth="4" strokeLinecap="round" opacity=".9" />
      <path d="M91 65c0-11 9-20 20-20h52c11 0 20 9 20 20v29c0 11-9 20-20 20h-10l-15 13v-13h-27c-11 0-20-9-20-20V65Z" fill="#4762C8" opacity=".28" filter="url(#hero-shadow)" />
      <path d="M91 61c0-11 9-20 20-20h52c11 0 20 9 20 20v29c0 11-9 20-20 20h-10l-15 13v-13h-27c-11 0-20-9-20-20V61Z" fill="url(#hero-front)" stroke="#3456C9" strokeWidth="1.5" />
      <circle cx="116" cy="76" r="4" fill="#fff" /><circle cx="137" cy="76" r="4" fill="#fff" /><circle cx="158" cy="76" r="4" fill="#fff" />
      <path d="m43 43 2.5 7.5L53 53l-7.5 2.5L43 63l-2.5-7.5L33 53l7.5-2.5L43 43ZM194 23l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2 2-5.5Z" fill="#7288E7" />
      <circle cx="50" cy="97" r="3" fill="#A18BE8" /><circle cx="199" cy="91" r="3.5" fill="#8D9DF1" />
    </svg>
  );
}
