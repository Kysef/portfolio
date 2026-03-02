// src/components/Preloader.js
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader({ onFinish }) {
  const [loading, setLoading] = useState(true);
  const containerRef = useRef(null);
  const yRef = useRef(null);
  const eRef = useRef(null);

  useEffect(() => {
    const paths = [yRef.current, eRef.current];

    paths.forEach((path) => {
      const length = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });
    });

    const tl = gsap.timeline({
      onComplete: () => {
        setLoading(false);
        if (onFinish) onFinish();
      },
    });

    // Draw BOTH at same time 
    tl.to(paths, {
      strokeDashoffset: 0,
      duration: 1.8, 
      ease: "power1.inOut",
      stagger: 0, 
    });

    tl.to(containerRef.current, {
      opacity: 0,
      duration: 0.8,
      ease: "power2.inOut",
    });
  }, [onFinish]);

  if (!loading) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-white flex items-center justify-center z-50"
    >
      <svg
        width="320"
        height="200"
        viewBox="0 0 300 200"
        fill="none"
        stroke="black"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Y  */}
        <path
          ref={yRef}
          d="M60 40 L100 95 L140 40 M100 95 L100 160"
        />

        {/* E */}
        <path
          ref={eRef}
          d="M180 40 L180 160 M180 40 L240 40 M180 100 L230 100 M180 160 L240 160"
        />
      </svg>
    </div>
  );
}