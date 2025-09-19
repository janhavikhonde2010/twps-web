import React, { useEffect, useState } from "react";

const StickyWedge = () => {
  const slides: JSX.Element[] = [
    (
      <>
        <span>The Wise Parrot</span>
        <span className="text-red-500" aria-hidden>❤️</span>
        <span>your customers</span>
        <span className="mx-2 text-white/30">•</span>
        <span>The Wise Parrot</span>
        <span className="text-red-500" aria-hidden>❤️</span>
        <span> your business Growth</span>
      </>
    ),
    (<>
      The Wise Parrot is your loyal, smart Digital Assistant
    </>),
    (<>
      The Wise Parrot is your business Growth Buddy
    </>),
  ];

  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((p) => (p + 1) % slides.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-neutral-800/30 backdrop-blur-md border-t border-white/10 shadow-[0_-8px_20px_rgba(0,0,0,0.08)]">
      <div className="container mx-auto px-4 py-2 relative">
        <div className="flex items-center justify-center text-center">
          <div className="min-h-[24px] sm:min-h-[28px] w-full flex items-center justify-center">
            <div
              key={current}
              className="flex items-center gap-2 text-xs sm:text-sm font-medium text-white/90 flex-wrap justify-center animate-fade-in-up"
              aria-live="polite"
            >
              {slides[current]}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StickyWedge;
