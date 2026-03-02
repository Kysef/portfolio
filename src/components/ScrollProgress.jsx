import { useEffect, useState } from "react";

const ScrollProgress = ({ accentColor }) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div 
      className="fixed z-[9999] flex flex-col items-center pointer-events-none"
      style={{ 
        right: '50px', 
        top: '50%', 
        transform: 'translateY(-50%)' 
      }}
    >
      <div className="w-[3px] h-[18vh] bg-white/5 rounded-full relative overflow-hidden">
        <div 
          className="absolute top-0 left-0 w-full rounded-full transition-all"
          style={{ 
            height: `${scrollProgress}%`, 
            backgroundColor: accentColor,
            boxShadow: `0 0 15px ${accentColor}88`,
            transitionDuration: '700ms',
            transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)' 
          }}
        />
      </div>
    </div>
  );
};

export default ScrollProgress;