import React from 'react';
import { TouchDoodle } from '../types';

interface TouchDoodlesProps {
  doodles: TouchDoodle[];
}

const DoodleGraphic: React.FC<{ variant: number; color: string; size: number }> = ({
  variant,
  color,
  size,
}) => {
  switch (variant % 6) {
    // 1. 4-point sparkle star + cross & circle (from photo 2)
    case 0:
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M28 12C29.5 22 33 25.5 43 27C33 28.5 29.5 32 28 42C26.5 32 23 28.5 13 27C23 25.5 26.5 22 28 12Z"
            stroke={color}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M48 14V22M44 18H52" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="48" cy="40" r="3.5" stroke={color} strokeWidth="2.4" />
          <circle cx="15" cy="14" r="2" fill={color} />
        </svg>
      );
    // 2. Hand-drawn heart + little swirl & star (from photo 2)
    case 1:
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M32 45C32 45 15 34.5 15 23.5C15 18 19.5 14 24.5 14C28 14 30.8 16 32 18.5C33.2 16 36 14 39.5 14C44.5 14 49 18 49 23.5C49 34.5 32 45 32 45Z"
            stroke={color}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M52 15C55 15 57 18 54 20.5"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path d="M12 42V48M9 45H15" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="51" cy="39" r="2.5" fill={color} />
        </svg>
      );
    // 3. Smiling puffy cloud with motion lines (from photo 2)
    case 2:
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M19 42H46C51 42 54.5 38.5 54.5 34C54.5 30 51.5 26.8 47.6 26.3C46.5 20.5 41.4 16.5 35.5 16.5C30 16.5 25.3 20 23.8 25C18.5 25.2 14 29.2 14 34.5C14 38.7 16.2 42 19 42Z"
            stroke={color}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="30" cy="30" r="1.7" fill={color} />
          <circle cx="39" cy="30" r="1.7" fill={color} />
          <path d="M32 34C33.5 35.6 35.8 35.6 37 34" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M9 22L13 24M52 16L55 13" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    // 4. Five-petal doodle flower + little swirl (from photo 2)
    case 3:
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M32 20C32 14 39 14 39 20C45 18 48 25 42 29C47 34 42 41 36 37C35 44 27 44 26 37C20 41 15 34 20 29C14 25 17 18 23 20C23 14 32 14 32 20Z"
            stroke={color}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="31.5" cy="29.5" r="3" stroke={color} strokeWidth="2.2" />
          <path d="M13 46C16 49 20 47 18 43" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M49 43V49M46 46H52" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    // 5. Shooting 5-point star with speed streaks (from photo 2)
    case 4:
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M36 16L40 25L50 26L42.5 32.5L44.5 42L36 37L27.5 42L29.5 32.5L22 26L32 25L36 16Z"
            stroke={color}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M10 38L19 34M12 46L22 41M15 27L20 26" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="52" cy="17" r="2.2" fill={color} />
        </svg>
      );
    // 6. Curly loop spiral + tiny sparkle (from photo 2)
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path
            d="M32 34C32 30.5 36.5 29.5 38 33C39.8 37.2 34.5 41.5 29.5 39.5C23.5 37 22 29.5 26 24.5C30.8 18.5 41.5 19.5 45.5 27C49 33.5 46 42 40 46"
            stroke={color}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path d="M16 18V25M12.5 21.5H19.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="51" cy="18" r="2.5" stroke={color} strokeWidth="2.2" />
          <circle cx="17" cy="44" r="2" fill={color} />
        </svg>
      );
  }
};

export const TouchDoodles: React.FC<TouchDoodlesProps> = ({ doodles }) => {
  if (doodles.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      {doodles.map((d) => (
        <div
          key={d.id}
          className="animate-doodle-pop absolute"
          style={{
            left: d.x,
            top: d.y,
            transform: `rotate(${d.rotation}deg)`,
          }}
        >
          <DoodleGraphic variant={d.variant} color={d.color} size={d.size} />
        </div>
      ))}
    </div>
  );
};
