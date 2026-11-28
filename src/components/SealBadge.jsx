import { useId } from 'react';

export function SealBadge({ text = 'PURPOSE & PRECISION • BENGALURU • ', size = 112 }) {
  const pathId = useId();
  return (
    <div className="seal-badge" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="seal-svg">
        <defs>
          <path
            id={pathId}
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <circle cx="60" cy="60" r="56" fill="none" stroke="rgba(227,181,171,0.28)" strokeWidth="1" />
        <circle cx="60" cy="60" r="30" fill="none" stroke="rgba(227,181,171,0.22)" strokeWidth="1" />
        <text className="seal-ring-text">
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="seal-center-mark">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
        </svg>
      </div>
    </div>
  );
}
