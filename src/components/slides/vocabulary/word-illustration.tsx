import type { ReactNode } from 'react';
import type { VocabularyWord } from '@/data/vocabulary';

/* Fixed colours: the pictures always stand on the same lavender panel. */
const ink = '#3b0a5c';
const coral = '#f27f80';
const red = '#c2322f';
const yellow = '#f6c65b';
const green = '#2f8f57';
const steel = '#a79db8';
const line = '#d5cbe3';
const skin = '#e9b08a';

const round = {
  fill: 'none',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const shadow = <ellipse cx="120" cy="164" rx="78" ry="7" fill="#c9b8ee" />;

const plate = (
  <>
    <path d="M28 126h184c-6 24-42 36-92 36s-86-12-92-36Z" fill={ink} />
    <ellipse cx="120" cy="126" rx="94" ry="17" fill="#fff" />
    <ellipse cx="120" cy="127" rx="72" ry="11" fill={line} />
  </>
);

const receipt = (
  <>
    <path
      d="M68 18h104v138l-13-9-13 9-13-9-13 9-13-9-13 9-13-9-13 9Z"
      fill="#fff"
    />
    <path d="M104 36h32" stroke={ink} strokeWidth="7" {...round} />
  </>
);

const pictures: Record<VocabularyWord, ReactNode> = {
  undercooked: (
    <>
      {shadow}
      {plate}
      <path
        d="M58 118c-6-34 22-62 64-62s70 26 62 60c-22 14-104 16-126 2Z"
        fill="#8a4a2c"
      />
      <path
        d="M72 112c-2-24 18-42 50-42s54 18 48 40c-20 10-80 12-98 2Z"
        fill={coral}
      />
      <path
        d="M92 104c2-14 14-22 32-22s30 8 28 20c-16 7-48 8-60 2Z"
        fill={red}
      />
      <path
        d="M84 60l10-10M112 50l8-10M142 54l8-8"
        stroke="#5e2f1a"
        strokeWidth="6"
        {...round}
      />
    </>
  ),
  dish: (
    <>
      {shadow}
      {plate}
      <path
        d="M60 122c-2-36 22-58 60-58s62 22 60 58c-24 10-96 10-120 0Z"
        fill={yellow}
      />
      <path
        d="M72 116c6-24 26-38 52-38M90 120c4-18 18-28 36-28s32 10 38 26M168 112c-4-16-14-26-26-32"
        stroke="#cf9126"
        strokeWidth="5"
        {...round}
      />
      <path
        d="M88 72c4-16 20-22 36-20 18 2 28 10 28 22-6 10-16 4-24 8-8 6-14 0-20 0-10 2-20-2-20-10Z"
        fill={red}
      />
      <path d="M120 56c-14 0-22-8-24-22 14-2 24 8 24 22Z" fill="#46ad70" />
      <path d="M119 56c0-16 10-26 26-26 0 16-10 26-26 26Z" fill={green} />
    </>
  ),
  kitchen: (
    <>
      <path d="M96 6h48v20l28 26H68l28-26Z" fill={steel} />
      <path d="M62 50h116v10H62Z" fill="#8a7f9e" />
      <path
        d="M106 88c-6-7 5-10 0-18M134 88c-6-7 5-10 0-18"
        stroke="#fff"
        strokeWidth="5"
        {...round}
      />
      <path
        d="M84 100h72v14a14 14 0 0 1-14 14H98a14 14 0 0 1-14-14Z"
        fill={coral}
      />
      <path d="M78 94h84v9H78Z" fill={red} />
      <path d="M156 108h26" stroke={ink} strokeWidth="8" {...round} />
      <path d="M46 128h148v44H46Z" fill={ink} />
      <path d="M46 128h148v9H46Z" fill="#fff" />
      <rect x="64" y="148" width="64" height="24" rx="4" fill={yellow} />
      <circle cx="150" cy="157" r="6" fill="#fff" />
      <circle cx="172" cy="157" r="6" fill="#fff" />
    </>
  ),
  chef: (
    <>
      <path d="M54 172c0-32 24-48 66-48s66 16 66 48Z" fill="#fff" />
      <path d="M104 108h32v24c-8 12-24 12-32 0Z" fill="#d9996f" />
      <path d="M98 126l22 16 22-16 8 10-30 22-30-22Z" fill={coral} />
      <circle cx="112" cy="164" r="3.5" fill={ink} />
      <circle cx="128" cy="164" r="3.5" fill={ink} />
      <path d="M88 68h64v24a32 32 0 0 1-64 0Z" fill={skin} />
      <path
        d="M86 70V52C68 50 64 26 82 20c8-16 28-20 38-10 10-10 30-6 38 10 18 6 14 30-4 32v18Z"
        fill="#fff"
      />
      <path d="M86 60h68v11H86Z" fill={line} />
      <circle cx="107" cy="86" r="3.5" fill={ink} />
      <circle cx="133" cy="86" r="3.5" fill={ink} />
      <path
        d="M108 101c7 7 17 7 24 0"
        stroke={ink}
        strokeWidth="4"
        {...round}
      />
    </>
  ),
  patience: (
    <>
      {shadow}
      <path
        d="M78 26h84c0 36-14 46-32 62 18 16 32 26 32 62H78c0-36 14-46 32-62-18-16-32-26-32-62Z"
        fill="#fff"
      />
      <path d="M90 52h60c-5 14-16 22-30 34-14-12-25-20-30-34Z" fill={yellow} />
      <path d="M120 84v44" stroke={yellow} strokeWidth="5" {...round} />
      <path d="M86 150c4-16 18-24 34-24s30 8 34 24Z" fill={yellow} />
      <rect x="66" y="14" width="108" height="14" rx="7" fill={ink} />
      <rect x="66" y="148" width="108" height="14" rx="7" fill={ink} />
    </>
  ),
  offer: (
    <>
      <path d="M66 92a54 54 0 0 1 108 0Z" fill="#fff" />
      <path
        d="M82 84a40 40 0 0 1 26-30"
        stroke={line}
        strokeWidth="6"
        {...round}
      />
      <circle cx="120" cy="34" r="8" fill={coral} />
      <rect x="50" y="92" width="140" height="11" rx="5.5" fill={ink} />
      <path
        d="M84 112h66a10 10 0 0 1 0 19h-30 44l28-13c12-4 18 8 8 16l-40 26c-6 4-12 5-20 5H92l-20 8-14-46c8-10 16-15 26-15Z"
        fill={skin}
      />
      <path d="M28 122l28-10 22 54-28 10Z" fill={coral} />
    </>
  ),
  'free drink': (
    <>
      {shadow}
      <path d="M112 60L128 12h22" stroke={coral} strokeWidth="8" {...round} />
      <path d="M66 46h84l-10 116H76Z" fill="#fff" />
      <path d="M71 78h74l-7 78H78Z" fill={yellow} />
      <rect
        x="84"
        y="86"
        width="20"
        height="20"
        rx="4"
        fill="#fff"
        opacity=".7"
        transform="rotate(-12 94 96)"
      />
      <rect
        x="110"
        y="104"
        width="20"
        height="20"
        rx="4"
        fill="#fff"
        opacity=".7"
        transform="rotate(14 120 114)"
      />
      <circle cx="166" cy="112" r="32" fill={green} />
      <text
        x="166"
        y="121"
        textAnchor="middle"
        fontSize="26"
        fontWeight="700"
        fill="#fff"
      >
        $0
      </text>
    </>
  ),
  bill: (
    <>
      {shadow}
      {receipt}
      <path
        d="M84 58h40M84 76h32M84 94h44M142 58h14M142 76h14M142 94h14"
        stroke={steel}
        strokeWidth="6"
        {...round}
      />
      <rect x="80" y="110" width="80" height="24" rx="6" fill={yellow} />
      <path d="M90 122h24M138 122h12" stroke={ink} strokeWidth="6" {...round} />
    </>
  ),
  'remove from the bill': (
    <>
      {shadow}
      {receipt}
      <path
        d="M84 58h40M84 98h44M142 58h14M142 98h14M84 122h30M138 122h18"
        stroke={steel}
        strokeWidth="6"
        {...round}
      />
      <rect x="76" y="67" width="88" height="21" rx="6" fill="#fcdada" />
      <path d="M84 77h36M142 77h14" stroke={coral} strokeWidth="6" {...round} />
      <path d="M78 77h84" stroke={red} strokeWidth="5" {...round} />
      <circle cx="180" cy="77" r="22" fill={red} />
      <path d="M170 77h20" stroke="#fff" strokeWidth="7" {...round} />
    </>
  ),
  'make sure': (
    <>
      {shadow}
      <rect x="62" y="24" width="104" height="134" rx="12" fill={ink} />
      <rect x="72" y="36" width="84" height="112" rx="5" fill="#fff" />
      <rect x="94" y="14" width="40" height="22" rx="8" fill={coral} />
      <path
        d="M82 62l6 6 10-12M82 90l6 6 10-12M82 118l6 6 10-12"
        stroke={green}
        strokeWidth="6"
        {...round}
      />
      <path
        d="M110 62h34M110 90h24M110 118h28"
        stroke={steel}
        strokeWidth="6"
        {...round}
      />
      <path d="M182 134l22 24" stroke={ink} strokeWidth="12" {...round} />
      <circle
        cx="164"
        cy="112"
        r="27"
        fill="#eaf6ff"
        stroke={ink}
        strokeWidth="8"
      />
      <path d="M152 112l9 9 16-18" stroke={green} strokeWidth="7" {...round} />
    </>
  ),
};

/** A small picture of the word. The word and meaning beside it say the same. */
export function WordIllustration({ word }: { word: VocabularyWord }) {
  return (
    <svg
      viewBox="0 0 240 180"
      aria-hidden
      className="absolute inset-0 size-full p-4 motion-safe:animate-pop-in"
    >
      {pictures[word]}
    </svg>
  );
}
