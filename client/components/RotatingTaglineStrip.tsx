import React, { useState, useEffect } from 'react';
import { defaultTaglines, taglineSettings } from '../config/taglines';

interface TaglineStripProps {
  taglines?: string[];
  rotationInterval?: number;
  height?: string;
  backgroundColor?: string;
  textColor?: string;
  fontSize?: string;
  className?: string;
  animationType?: 'fade' | 'slide';
}

const RotatingTaglineStrip: React.FC<TaglineStripProps> = ({
  taglines = defaultTaglines,
  rotationInterval = taglineSettings.rotationInterval,
  height = taglineSettings.height,
  backgroundColor = taglineSettings.backgroundColor,
  textColor = taglineSettings.textColor,
  fontSize = taglineSettings.fontSize,
  className = "",
  animationType = 'fade'
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [animationClass, setAnimationClass] = useState(
    animationType === 'fade' ? 'opacity-100' : 'translate-x-0'
  );

  useEffect(() => {
    if (taglines.length <= 1) return;

    const interval = setInterval(() => {
      if (animationType === 'fade') {
        // Fade animation
        setAnimationClass('opacity-0');
        setTimeout(() => {
          setCurrentIndex((prevIndex) => (prevIndex + 1) % taglines.length);
          setAnimationClass('opacity-100');
        }, 300);
      } else {
        // Slide animation
        setAnimationClass('-translate-x-full');
        setTimeout(() => {
          setCurrentIndex((prevIndex) => (prevIndex + 1) % taglines.length);
          setAnimationClass('translate-x-full');
          // Quick reset to center position
          setTimeout(() => {
            setAnimationClass('translate-x-0');
          }, 50);
        }, 300);
      }
    }, rotationInterval);

    return () => clearInterval(interval);
  }, [taglines.length, rotationInterval, animationType]);

  if (!isVisible || taglines.length === 0) return null;

  return (
    <>
      {/* Fixed positioning container */}
      <div 
        className={`fixed bottom-0 left-0 right-0 z-40 ${className}`}
        style={{
          height,
          backgroundColor,
          backdropFilter: 'blur(8px)',
          borderTop: '1px solid rgba(0, 0, 0, 0.1)',
          boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.1)'
        }}
      >
        {/* Content container */}
        <div className="h-full flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Rotating text */}
          <div
            className={`text-center transition-all duration-500 ease-in-out ${animationClass}`}
            style={{
              color: textColor,
              fontSize,
              fontWeight: '500',
              lineHeight: '1.4',
              maxWidth: '90%'
            }}
          >
            {taglines[currentIndex]}
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/10 hover:bg-black/20 transition-colors duration-200 flex items-center justify-center text-gray-500 hover:text-gray-700"
          aria-label="Close tagline strip"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {/* Progress indicators */}
        {taglines.length > 1 && (
          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex space-x-1">
            {taglines.map((_, index) => (
              <div
                key={index}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-orange-500' 
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Spacer to prevent content from being hidden behind the strip */}
      <div style={{ height }} className="w-full" />
    </>
  );
};

export default RotatingTaglineStrip;
