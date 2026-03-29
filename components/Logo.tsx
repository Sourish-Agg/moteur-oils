import React from 'react';

interface LogoProps {
  className?: string; // Should control height, e.g., "h-12"
  variant?: 'dark' | 'light'; // dark text or light text
}

const Logo: React.FC<LogoProps> = ({ className = "h-10", variant = 'dark' }) => {
  const textColor = variant === 'dark' ? 'text-slate-900' : 'text-white';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* SVG Drop Icon */}
      <svg 
        viewBox="0 0 100 140" 
        className="h-full w-auto"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Moteur Logo Icon"
      >
        <path 
          d="M50 0C50 0 5 60 5 95C5 119.853 25.147 140 50 140C74.853 140 95 119.853 95 95C95 60 50 0 50 0Z" 
          className="fill-accent-600"
        />
        {/* Shine/Reflection */}
        <path 
          d="M30 60 Q 20 80 25 100" 
          stroke="white" 
          strokeWidth="6" 
          strokeLinecap="round" 
          strokeOpacity="0.3" 
        />
      </svg>
      
      {/* Text */}
      <div className={`font-display font-black tracking-tighter flex items-baseline leading-none select-none ${textColor}`} style={{ fontSize: '200%' }}>
        <span>M</span>
        <span className="text-accent-600">O</span>
        <span>TEUR</span>
        <sup className="text-[0.4em] ml-0.5 font-sans font-medium text-slate-400">TM</sup>
      </div>
    </div>
  );
};

export default Logo;