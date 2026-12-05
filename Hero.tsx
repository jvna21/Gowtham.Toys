import React, { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  onShopAll: () => void;
  onShopNotebooks: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopAll, onShopNotebooks }) => {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Reveal "Gowtham" in just 1 scroll down (>= 20px), reset at very top
      if (window.scrollY >= 20) {
        setRevealed(true);
      } else {
        setRevealed(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleRevealScrollClick = () => {
    window.scrollTo({ top: 110, behavior: 'smooth' });
  };

  return (
    <section className="relative bg-[#C1DFEE] pt-6 sm:pt-10 pb-14 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10 rounded-[28px] bg-[#B4D8EA]/60 px-6 py-8 sm:px-10 sm:py-12 border border-[#A5CDE1]/70">
          {/* Left Editorial Reveal Block */}
          <div className="lg:col-span-7 flex flex-col items-start min-w-0">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#433224]/75 mb-3">
              Curated Kids Collection
            </p>

            {/* Opening 'G toys' -> 1-Scroll Reveal 'Gowtham toys' with zero clipping */}
            <h1
              className="w-full overflow-visible py-2"
              aria-label={revealed ? 'Gowtham toys' : 'G toys'}
            >
              <span className="inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 overflow-visible">
                <span className="inline-flex items-baseline overflow-visible px-2 py-1 -ml-2">
                  <span className="font-script text-[clamp(3.2rem,7.2vw,5.4rem)] leading-[1.18] font-bold text-[#433224] select-none inline-block">
                    G
                  </span>
                  <span
                    className={`font-script text-[clamp(3.2rem,7.2vw,5.4rem)] leading-[1.18] font-bold text-[#433224] select-none inline-block transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left ${
                      revealed
                        ? 'max-w-[420px] opacity-100 translate-x-0 pr-3'
                        : 'max-w-0 opacity-0 -translate-x-2 overflow-hidden pr-0'
                    }`}
                    aria-hidden={!revealed}
                  >
                    owtham
                  </span>
                </span>
                <span className="font-display text-[clamp(2.3rem,5vw,3.8rem)] leading-[1.08] font-bold text-[#433224] tracking-tight">
                  toys
                </span>
              </span>
            </h1>

            <p className="mt-3 max-w-xl text-base sm:text-lg leading-relaxed text-[#433224]/90">
              {revealed
                ? 'Welcome to Gowtham Toys — cute hardcover diaries, pull-back racers, musical companions, and cheerful gifts designed to spark everyday wonder.'
                : 'Scroll down once to meet Gowtham Toys — playful notebooks, racers, bubble blasters & happy gifts made for curious little hands.'}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onShopAll}
                className="rounded-full bg-[#433224] px-7 py-3 text-sm sm:text-base font-semibold text-[#FDF6E9] hover:bg-[#332419] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 shadow-sm"
              >
                Shop All Toys
              </button>
              <button
                type="button"
                onClick={onShopNotebooks}
                className="rounded-full border border-[#433224]/25 bg-[#FDF6E9]/85 px-6 py-3 text-sm sm:text-base font-semibold text-[#433224] hover:bg-[#FDF6E9] transition-all whitespace-nowrap shrink-0"
              >
                Notebooks & Diaries
              </button>

              {!revealed && (
                <button
                  type="button"
                  onClick={handleRevealScrollClick}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-[#433224]/80 hover:text-[#433224] transition-colors whitespace-nowrap"
                >
                  <span>1 scroll to reveal</span>
                  <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
                </button>
              )}
            </div>
          </div>

          {/* Right Curated Showcase Collage (matching Photo 1 warm playful studio aesthetic) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 items-stretch">
            <div className="rounded-2xl bg-[#FFFDF8] p-3 border border-[#E7DBC3] shadow-xs flex flex-col justify-between">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-white flex items-center justify-center">
                <img
                  src="/products/image_32fb2283.png"
                  alt="Sea Salt Dessert Bear Notebook"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain p-1"
                />
              </div>
              <p className="mt-2 text-xs font-semibold text-[#433224] truncate">
                Kawaii Diaries
              </p>
            </div>

            <div className="rounded-2xl bg-[#D7B059] p-3 border border-[#C69E45] shadow-xs flex flex-col justify-between">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-white flex items-center justify-center">
                <img
                  src="/products/image_12f9237f.png"
                  alt="3D Squishy Astronaut Space Diary"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain p-1"
                />
              </div>
              <p className="mt-2 text-xs font-semibold text-[#433224] truncate">
                3D Space Journal
              </p>
            </div>

            <div className="rounded-2xl bg-[#FDF6E9] p-3 border border-[#E7DBC3] shadow-xs flex flex-col justify-between">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-white flex items-center justify-center">
                <img
                  src="/products/image_be1e429f.png"
                  alt="Singing Twin Birds Cage"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain p-1"
                />
              </div>
              <p className="mt-2 text-xs font-semibold text-[#433224] truncate">
                Singing Twin Birds
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFFDF8] p-3 border border-[#E7DBC3] shadow-xs flex flex-col justify-between">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-white flex items-center justify-center">
                <img
                  src="/products/image_4b4c2249.png"
                  alt="Pull-Back Luxury Sports Car"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain p-1"
                />
              </div>
              <p className="mt-2 text-xs font-semibold text-[#433224] truncate">
                Pull-Back Racers
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scalloped Wave Divider transitioning from Sky Blue #C1DFEE into Warm Cream #FDF6E9 (Photo 1 motif) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-6 sm:h-8 overflow-hidden"
      >
        <svg
          className="h-full w-full"
          preserveAspectRatio="none"
          viewBox="0 0 1200 40"
          fill="none"
        >
          <path
            d="M0 0C30 0 30 30 60 30C90 30 90 0 120 0C150 0 150 30 180 30C210 30 210 0 240 0C270 0 270 30 300 30C330 30 330 0 360 0C390 0 390 30 420 30C450 30 450 0 480 0C510 0 510 30 540 30C570 30 570 0 600 0C630 0 630 30 660 30C690 30 690 0 720 0C750 0 750 30 780 30C810 30 810 0 840 0C870 0 870 30 900 30C930 30 930 0 960 0C990 0 990 30 1020 30C1050 30 1050 0 1080 0C1110 0 1110 30 1140 30C1170 30 1170 0 1200 0V40H0V0Z"
            fill="#FDF6E9"
          />
        </svg>
      </div>
    </section>
  );
};
