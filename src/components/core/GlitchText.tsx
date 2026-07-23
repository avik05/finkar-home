'use client';

import { useState } from 'react';

const CHARS = '!<>-_\\\\/[]{}—=+*^?#________';

export default function GlitchText({ text, className = "" }: { text: string, className?: string }) {
  const [displayText, setDisplayText] = useState(text);
  const [isHovering, setIsHovering] = useState(false);

  const handleHover = () => {
    if (isHovering) return;
    setIsHovering(true);
    let iteration = 0;
    
    const interval = setInterval(() => {
      setDisplayText((prev) => 
        text.split("")
          .map((letter, index) => {
            if (index < iteration) {
              return text[index];
            }
            if (text[index] === " ") return " ";
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        clearInterval(interval);
        setDisplayText(text);
        setIsHovering(false);
      }
      iteration += 1 / 3;
    }, 30);
  };

  return (
    <span 
      onMouseEnter={handleHover} 
      className={`inline-block cursor-default ${className}`}
    >
      {displayText}
    </span>
  );
}
