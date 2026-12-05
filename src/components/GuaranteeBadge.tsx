import React from 'react';

interface GuaranteeSealProps {
  className?: string;
}

export const GuaranteeSeal: React.FC<GuaranteeSealProps> = ({ className = 'w-16 h-16' }) => {
  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      role="img"
      aria-label="7-Day Money-Back Guarantee Seal"
    >
      <circle cx="48" cy="48" r="45" fill="#132238" stroke="#F6C445" strokeWidth="3" />
      <circle
        cx="48"
        cy="48"
        r="38"
        fill="none"
        stroke="#F6C445"
        strokeWidth="1.25"
        strokeDasharray="3 3"
      />
      <text
        x="48"
        y="37"
        textAnchor="middle"
        fill="#F6C445"
        fontSize="22"
        fontWeight="800"
        fontFamily="Outfit, sans-serif"
      >
        7-DAY
      </text>
      <text
        x="48"
        y="53"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="0.8"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        MONEY-BACK
      </text>
      <text
        x="48"
        y="66"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="0.8"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        GUARANTEE
      </text>
    </svg>
  );
};
