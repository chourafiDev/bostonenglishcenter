/** A plate of pasta and the two speech bubbles that follow it. */
export function CoverIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 420"
      className={className}
      role="img"
      aria-label="A plate of pasta with a customer’s and a waiter’s speech bubbles above it"
    >
      <defs>
        <linearGradient id="cover-pasta" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbd984" />
          <stop offset="1" stopColor="#eeb243" />
        </linearGradient>
        <linearGradient id="cover-sauce" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#ea5a4f" />
          <stop offset="1" stopColor="#c2322f" />
        </linearGradient>
        <linearGradient id="cover-fork" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#e6e1ee" />
          <stop offset="1" stopColor="#a79db8" />
        </linearGradient>
      </defs>

      <ellipse cx="240" cy="394" rx="176" ry="12" fill="var(--border)" />
      <CustomerBubble />
      <WaiterBubble />
      <Steam />
      <Plate />
      <Pasta />
      <Topping />
    </svg>
  );
}

const popIn =
  'origin-bottom [transform-box:fill-box] motion-safe:animate-pop-in';

function CustomerBubble() {
  return (
    <g className={`${popIn} [animation-delay:200ms]`}>
      <path
        d="M56 30h180a28 28 0 0 1 28 28v56a28 28 0 0 1-28 28H132l-26 24a5 5 0 0 1-8-4v-20H56a28 28 0 0 1-28-28V58a28 28 0 0 1 28-28Z"
        fill="var(--coral)"
      />
      <path
        d="M62 70h140M62 102h86"
        fill="none"
        stroke="var(--coral-foreground)"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </g>
  );
}

function WaiterBubble() {
  return (
    <g className={`${popIn} [animation-delay:450ms]`}>
      <path
        d="M326 82h96a28 28 0 0 1 28 28v44a28 28 0 0 1-28 28h-8v18a5 5 0 0 1-8 4l-24-22h-56a28 28 0 0 1-28-28v-44a28 28 0 0 1 28-28Z"
        fill="var(--secondary)"
      />
      <path
        d="M374 158c-21-13-29-23-29-34 0-9 7-15 15-15 6 0 11 3 14 9 3-6 8-9 14-9 8 0 15 6 15 15 0 11-8 21-29 34Z"
        fill="var(--secondary-foreground)"
      />
    </g>
  );
}

function Steam() {
  return (
    <g fill="none" stroke="var(--border)" strokeWidth="6" strokeLinecap="round">
      <path
        d="M176 208c-10-10 8-16 0-28"
        className="motion-safe:animate-steam"
      />
      <path
        d="M292 206c-10-10 8-18 0-32"
        className="[animation-delay:-2s] motion-safe:animate-steam"
      />
    </g>
  );
}

function Plate() {
  return (
    <>
      <path
        d="M54 300h372c0 50-62 88-186 88S54 350 54 300Z"
        fill="var(--primary)"
      />
      <path
        d="M92 338c26 24 72 36 124 38"
        fill="none"
        stroke="var(--primary-foreground)"
        strokeOpacity="0.16"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <ellipse cx="240" cy="300" rx="190" ry="42" fill="var(--secondary)" />
      <ellipse cx="240" cy="298" rx="150" ry="30" fill="var(--card)" />
      <ellipse cx="240" cy="306" rx="122" ry="19" fill="var(--border)" />
    </>
  );
}

function Pasta() {
  return (
    <>
      {/* The fork stands in the pasta, so it is drawn first. */}
      <g transform="rotate(66 330 262)">
        <path
          d="M312 292v-34c0-14 8-22 14-26l2-104a5 5 0 0 1 10 0l2 104c6 4 14 12 14 26v34Z"
          fill="url(#cover-fork)"
        />
      </g>
      <path
        d="M126 298c-4-54 48-92 114-92s118 38 114 92c-18 14-62 20-114 20s-96-6-114-20Z"
        fill="url(#cover-pasta)"
      />
      <g fill="none" strokeLinecap="round" strokeWidth="5">
        <g stroke="#cf9126">
          <path d="M142 288c8-38 44-66 92-68" />
          <path d="M158 300c6-36 40-60 84-60 42 0 76 20 88 52" />
          <path d="M184 306c6-26 30-42 62-42 30 0 54 14 62 38" />
          <path d="M212 310c4-14 16-22 34-22s30 8 36 20" />
          <path d="M340 286c-8-26-28-46-56-58" />
        </g>
        <g stroke="#fdeab4">
          <path d="M150 294c8-34 38-58 80-62" />
          <path d="M172 303c8-28 34-48 70-50" />
          <path d="M322 298c-8-22-26-36-48-42" />
        </g>
      </g>
    </>
  );
}

function Topping() {
  return (
    <>
      <path
        d="M174 230c4-24 36-38 68-36 34 2 62 16 66 38 2 14-14 14-22 10-8 16-24 6-34 8-6 18-22 16-26 2-12 4-18-6-28-6-12 0-26-2-24-16Z"
        fill="url(#cover-sauce)"
      />
      <path
        d="M194 220c8-9 22-13 36-13"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.35"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path d="M242 206c-26 2-42-10-46-32 24-4 42 8 46 32Z" fill="#46ad70" />
      <path d="M240 206c-2-28 14-46 42-48 4 28-12 46-42 48Z" fill="#2f8f57" />
      <g
        fill="none"
        stroke="#fff"
        strokeOpacity="0.4"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        <path d="M234 200c-8-10-16-16-26-20M246 200c8-14 16-24 27-33" />
      </g>
    </>
  );
}
