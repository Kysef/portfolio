import React, { useState, useEffect, useRef } from "react";
import aboutPageIcon from "../assets/62.jpg";
import IconSecondary from "../assets/cat.gif";

function About() {
  const [isHovered, setIsHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const startTimeRef = useRef();
  const DURATION = 1000;

  useEffect(() => {
    let animationFrame;

    const animate = (time) => {
      if (!startTimeRef.current) startTimeRef.current = time;
      const elapsed = time - startTimeRef.current;

      const newProgress = Math.min((elapsed / DURATION) * 100, 100);
      setProgress(newProgress);

      if (newProgress >= 100) {
        setIsActive((prev) => !prev);
        startTimeRef.current = null;
        setProgress(0);
        setIsHovered(false);
        return;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    if (isHovered) {
      cancelAnimationFrame(animationFrame);
      startTimeRef.current = null;
      animationFrame = requestAnimationFrame(animate);
    } else {
      setProgress(0);
      cancelAnimationFrame(animationFrame);
    }

    return () => cancelAnimationFrame(animationFrame);
  }, [isHovered]);

  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  const getFillStyle = (active) => ({
    backgroundImage:
      "linear-gradient(to right, rgba(251, 113, 133, 0.5), rgba(251, 113, 133, 0.5))",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "left",
    backgroundSize: active ? "100% 100%" : "0% 100%",
    transition: active
      ? "background-size 0.7s ease-in-out, color 0.7s ease-in-out"
      : "background-size 0s, color 0.5s ease-in-out, background-color 0.5s ease-in-out",
  });

  return (
    <div className="flex flex-col items-center w-full text-white px-8 md:px-0">
      <div className="w-full max-w-4xl">
        <div className="flex items-center gap-5 mb-3 md:mb-4">
          <div
            className="relative shrink-0 cursor-pointer flex items-center justify-center w-20 h-20 md:w-24 md:h-24"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <svg className="absolute inset-0 w-full h-full -rotate-90 z-20 pointer-events-none">
              <circle
                cx="48"
                cy="48"
                r={radius}
                fill="transparent"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-white/10"
              />
              <circle
                cx="48"
                cy="48"
                r={radius}
                fill="transparent"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray={circumference}
                style={{
                  strokeDashoffset: isNaN(offset) ? circumference : offset,
                  transition:
                    progress === 0
                      ? "stroke-dashoffset 0.3s ease-out"
                      : "stroke-dashoffset 10ms linear",
                }}
                className="text-rose-400/55"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative w-[88px] h-[88px] md:w-[96px] md:h-[96px] z-10">
              <div className="absolute inset-0 rounded-full bg-[#0b0d12] shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_10px_30px_rgba(0,0,0,0.35)]" />

              <div className="absolute inset-[4px] rounded-full overflow-hidden">
                <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/10 to-transparent z-10 pointer-events-none" />

                <img
                  src={aboutPageIcon}
                  alt="Youssef"
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                    isActive
                      ? "opacity-0 scale-[0.99] rotate-[-2deg]"
                      : "opacity-100 scale-100 rotate-0"
                  }`}
                  style={{ transformOrigin: "center center" }}
                />

                <img
                  src={IconSecondary}
                  alt="Youssef Active"
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                    isActive
                      ? "opacity-100 scale-100 rotate-0"
                      : "opacity-0 scale-[1.02] rotate-[2deg]"
                  }`}
                  style={{ transformOrigin: "center center" }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-lg md:text-xl font-bold tracking-tight text-white">
              Hey, I&apos;m Youssef (yo-sef) 👋
            </span>

            <div className="flex items-center gap-2 mt-1 h-5 group cursor-pointer">
              <div className="flex-shrink-0 w-2 h-2 relative">
                <span className="animate-ping absolute inset-0 rounded-full bg-green-400 opacity-75"></span>
                <span className="relative block rounded-full h-2 w-2 bg-green-500"></span>
              </div>

              <div className="relative h-5 overflow-hidden">
                <div className="flex flex-col transition-transform duration-500 group-hover:-translate-y-5">
                  <span className="text-[11px] md:text-[12px] text-gray-400 font-medium h-5 flex items-center">
                    Available for internships
                  </span>
                  <a
                    href="mailto:elbennaniyoussef179@gmail.com"
                    className="text-[11px] md:text-xs text-green-500 h-5 flex items-center"
                  >
                    Reach out!
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p
          className={`text-base md:text-lg lg:text-lg leading-relaxed mb-3 md:mb-4 transition-colors duration-1000 max-w-3xl ${
            isActive ? "text-gray-500" : "text-gray-300"
          }`}
        >
          I&apos;m a{" "}
          <span
            className="relative inline-block px-1 rounded-sm text-white"
            style={getFillStyle(isActive)}
          >
            third-year software engineering
          </span>{" "}
          student{" "}
          <span
            className={`relative inline-block px-1 rounded-sm underline underline-offset-8 transition-all ${
              isActive
                ? "text-white decoration-transparent"
                : "text-white decoration-rose-400/50"
            }`}
            style={getFillStyle(isActive)}
          >
            @ISMAGI
          </span>
          , focused on turning ideas into reliable software. I plan, design,
          build, test, and deploy code by morning, hitting PRs by night.
        </p>

        <div className="flex flex-wrap items-center gap-4 md:gap-6 border-b border-white/5 pb-3 md:pb-4 w-full">
          <a
            href="https://ma.linkedin.com/in/youssef-el-bennani"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-2 transition-colors hover:text-rose-400"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
            <span className="text-sm font-semibold">LinkedIn</span>
          </a>

          <span className="text-rose-400/50">/</span>

          <a
            href="https://github.com/Kysef"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-2 transition-colors hover:text-rose-400"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            <span className="text-sm font-semibold">GitHub</span>
          </a>

          <span className="text-rose-400/50">/</span>

          <a
            href="/Resume.pdf"
            download="El Bennani Youssef CV.pdf"
            className="flex items-center gap-2 hover:text-rose-400 transition-colors group"
          >
            <span className="text-sm font-semibold">Resume</span>
            <span className="text-xl leading-none">&#x219D;</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default About;