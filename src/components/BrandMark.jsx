import React from 'react';

export function CrestSVG({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 2L36 10.5V29.5L20 38L4 29.5V10.5L20 2Z"
        stroke="#C8A96B"
        strokeWidth="1.2"
      />
      <path
        d="M20 6L32 12.5V27.5L20 34L8 27.5V12.5L20 6Z"
        stroke="#C8A96B"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      <path
        d="M14 14H26L14.5 26H26"
        stroke="#E2C890"
        strokeWidth="1.7"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export default function BrandMark({ subtitle = 'ATELIER COUTURE', onClick }) {
  return (
    <div className="brand-lockup" onClick={onClick} role="button" tabIndex={0}>
      <CrestSVG size={34} />
      <div className="brand-lockup-text">
        <span className="brand-lockup-name">ZEESHAN</span>
        {subtitle && <span className="brand-lockup-sub">{subtitle}</span>}
      </div>
    </div>
  );
}
