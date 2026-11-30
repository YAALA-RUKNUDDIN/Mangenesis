/**
 * MANGENESIS Brand Mark
 * Hand-built geometric SVG on a 48x48 grid:
 * Vertical basalt extraction shafts framing a dipping Sausar synclinal manganese seam
 * over a datum bench line. Flat filled paths only — scales cleanly from 16px favicon to header.
 */
export default function BrandMark({ size = 28, className = '', monochrome = false }) {
  const primaryFill = monochrome ? 'currentColor' : '#F2EDE4';
  const oreFill = monochrome ? 'currentColor' : '#D48A29';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect width="48" height="48" rx="6" fill="#141210" stroke="#332E28" strokeWidth="1.5" />
      <path
        fill={primaryFill}
        d="M9 36V11h6l9 13 9-13h6v25h-5.5V20.5L24 33.8 14.5 20.5V36H9z"
      />
      <path
        fill={oreFill}
        d="M24 33.8L31.5 23.2H34v4.4L24 40 14 27.6v-4.4h2.5L24 33.8z"
      />
      <rect x="9" y="39.5" width="30" height="2" fill={oreFill} />
    </svg>
  );
}
