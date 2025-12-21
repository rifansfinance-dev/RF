
import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'white' | 'gold';
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "h-10", variant = 'default', showText = true }) => {
  const isWhite = variant === 'white';
  
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
        <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" className={isWhite ? 'text-white/20' : 'text-gold/20'} />
        <path d="M35 75V25H55C65 25 70 30 70 37.5C70 45 65 50 55 50H35M52 50L72 75" stroke="url(#logoGradient)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="logoGradient" x1="35" y1="25" x2="72" y2="75">
            <stop stopColor="#C7A969" />
            <stop offset="1" stopColor="#E5DFC8" />
          </linearGradient>
        </defs>
      </svg>
      {showText && (
        <div className="flex flex-col items-start leading-none select-none">
          <span className={`text-[1.1em] font-black tracking-tighter ${isWhite ? 'text-white' : 'text-brand dark:text-white'}`}>ريفانس</span>
          <span className={`text-[0.85em] font-bold ${isWhite ? 'text-gold/80' : 'text-gold'}`}>المالية</span>
        </div>
      )}
    </div>
  );
};

export default Logo;
