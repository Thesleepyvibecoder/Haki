/**
 * Haki's drawn objects: the wordmark, the phone frame, the NFC card,
 * the QR + NFC table stand and a QR pattern. All are CSS/SVG, no images.
 */
import { useId, useMemo } from "react";
import "./ui.css";

/* ---------- Logo ----------
   The HAKI Connect logo (white, for dark grounds), from public/brand.
   variant "lockup": H mark + "HAKI Connect" side by side (nav, footer).
   variant "mark":   the H mark alone (small spots, e.g. the NFC card). */
const logoFiles = {
  lockup: { src: "/brand/haki-lockup-white.png", w: 963, h: 200 },
  mark: { src: "/brand/haki-mark-white.png", w: 212, h: 160 },
};

export const Wordmark = ({ className = "", variant = "lockup", alt = "HAKI Connect" }) => {
  const f = logoFiles[variant];
  return (
    <img
      className={`wordmark wordmark--${variant} ${className}`}
      src={f.src}
      width={f.w}
      height={f.h}
      alt={alt}
      decoding="async"
    />
  );
};

/* ---------- Contactless mark ---------- */
export const TapMark = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M8 8.5a5 5 0 0 1 0 7" />
    <path d="M12 6a9 9 0 0 1 0 12" />
    <path d="M16 3.5a13 13 0 0 1 0 17" />
  </svg>
);

/* ---------- Phone ---------- */
export const Phone = ({ children, className = "", label }) => (
  <div className={`phone ${className}`} role={label ? "img" : undefined} aria-label={label}>
    <div className="phone__body">
      <div className="phone__screen">
        <span className="phone__notch" aria-hidden="true" />
        {children}
      </div>
    </div>
  </div>
);

/* ---------- QR pattern (decorative, not scannable) ---------- */
export const QrPattern = ({ seed = 7, className = "" }) => {
  const cells = useMemo(() => {
    let s = seed;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return s / 2147483647;
    };
    const out = [];
    const finder = (x, y) => (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
    for (let y = 0; y < 21; y += 1) {
      for (let x = 0; x < 21; x += 1) {
        if (!finder(x, y) && rand() > 0.52) out.push([x, y]);
      }
    }
    return out;
  }, [seed]);

  const Finder = ({ x, y }) => (
    <g transform={`translate(${x} ${y})`}>
      <rect width="7" height="7" rx="1.4" fill="currentColor" />
      <rect x="1" y="1" width="5" height="5" rx="1" fill="#fff" />
      <rect x="2" y="2" width="3" height="3" rx="0.6" fill="currentColor" />
    </g>
  );

  return (
    <svg className={className} viewBox="-1 -1 23 23" aria-hidden="true">
      <rect x="-1" y="-1" width="23" height="23" rx="2" fill="#fff" />
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x + 0.08} y={y + 0.08} width="0.84" height="0.84" rx="0.2" fill="currentColor" />
      ))}
      <Finder x={0} y={0} />
      <Finder x={14} y={0} />
      <Finder x={0} y={14} />
    </svg>
  );
};

/* ---------- NFC business card ---------- */
export const NfcCard = ({ person, className = "" }) => (
  <div className={`nfc-card ${className}`} role="img" aria-label={`Haki NFC business card for ${person.name}`}>
    <div className="nfc-card__body">
    <div className="nfc-card__top">
      <span className="nfc-card__mono">{person.initials}</span>
      <TapMark className="nfc-card__tap" />
    </div>
    <div className="nfc-card__bottom">
      <span className="nfc-card__name">{person.name}</span>
      <span className="nfc-card__co">{person.company}</span>
    </div>
    <Wordmark variant="mark" alt="" className="nfc-card__brand" />
    </div>
  </div>
);

/* ---------- Table stand (QR + NFC) ---------- */
export const TableStand = ({ venue, className = "" }) => {
  const id = useId();
  return (
    <div className={`stand ${className}`} role="img" aria-label={`Table stand for ${venue.name} with a QR code and NFC tap point`}>
      <div className="stand__face">
        <span className="stand__venue">{venue.name}</span>
        <QrPattern seed={id.length * 97 + 11} className="stand__qr" />
        <span className="stand__cta">
          <TapMark className="stand__tap" /> Tap or scan
        </span>
        <span className="stand__sub">Menu · Order · Book</span>
        <span className="stand__table">{venue.table}</span>
      </div>
      <div className="stand__base" aria-hidden="true" />
    </div>
  );
};
