import image1 from "../assets/banner2.jpg";
import image2 from "../assets/13.jpg";
import image3 from "../assets/20.jpg";
import image4 from "../assets/4.jpg";
import image5 from "../assets/2.jpg";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { FaReact, FaNodeJs, FaAngular, FaDatabase } from "react-icons/fa";
import {
  SiNextdotjs, SiTailwindcss, SiExpress, SiMongodb,
  SiFirebase, SiSocketdotio, SiJsonwebtokens, SiGreensock,
  SiDjango, SiPytorch,
} from "react-icons/si";

export default function CursorPreview() {
  const previewRef = useRef(null);
  const imgRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  const techIcons = {
    NextJS: { icon: SiNextdotjs, color: "text-neutral-300" },
    React: { icon: FaReact, color: "text-cyan-400" },
    Tailwind: { icon: SiTailwindcss, color: "text-sky-400" },
    "Express.js": { icon: SiExpress, color: "text-neutral-300" },
    "Node.js": { icon: FaNodeJs, color: "text-green-500" },
    MongoDB: { icon: SiMongodb, color: "text-emerald-500" },
    Firebase: { icon: SiFirebase, color: "text-yellow-400" },
    GSAP: { icon: SiGreensock, color: "text-lime-400" },
    "Socket.io": { icon: SiSocketdotio, color: "text-purple-400" },
    JWT: { icon: SiJsonwebtokens, color: "text-pink-400" },
    MySQL: { icon: FaDatabase, color: "text-blue-500" },
    Django: { icon: SiDjango, color: "text-green-700" },
    PyTorch: { icon: SiPytorch, color: "text-red-400" },
    Angular: { icon: FaAngular, color: "text-red-500" },
    C: { icon: FaDatabase, color: "text-gray-400" },
  };

  const items = [
    {
      text: "Iyora",
      img: image1,
      description: "A web app for browsing and buying clothes online with cart and checkout functionality.",
      tech: ["React", "Tailwind", "Express.js", "Node.js", "MongoDB"],
    },
    {
      text: "Purrfect",
      img: image2,
      description: "Task management app with authentication and full CRUD functionality.",
      tech: ["React", "Tailwind", "Express.js", "Node.js", "MongoDB"],
    },
    {
      text: "My Portfolio",
      img: image3,
      description: "Built with React.js and Tailwind CSS & GSAP.",
      tech: ["React", "Tailwind", "GSAP"],
    },
    {
      text: "Project 4",
      img: image4,
      description: "coming soon ..",
      tech: ["NextJS", "Tailwind", "MySQL", "Django", "PyTorch"],
    },
    {
      text: "Project 5",
      img: image5,
      description: "coming soon ..",
      tech: ["C"],
    },
  ];

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;

    const xTo = gsap.quickTo(preview, "x", { duration: 0.4, ease: "power3" });
    const yTo = gsap.quickTo(preview, "y", { duration: 0.4, ease: "power3" });

    const moveHandler = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", moveHandler);
    return () => window.removeEventListener("mousemove", moveHandler);
  }, []);

  const handleEnter = (img) => {
    if (window.innerWidth < 768) return;
    imgRef.current.src = img;
    gsap.to(previewRef.current, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out" });
  };

  const handleLeave = () => {
    if (window.innerWidth < 768) return;
    gsap.to(previewRef.current, { opacity: 0, scale: 0.8, duration: 0.3, ease: "power3.out" });
  };

  const handleTap = (index, img) => {
    if (window.innerWidth >= 768) return;
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="relative text-white min-h-screen">
      <div className="w-[90%] md:w-[70%] mx-auto">
        {items.map((item, index) => (
          <div
            key={index}
            onMouseEnter={() => handleEnter(item.img)}
            onMouseLeave={handleLeave}
            onClick={() => handleTap(index, item.img)}
            className="py-4 md:py-5 border-b border-neutral-800 cursor-pointer group"
          >
            <h2 className="text-2xl md:text-3xl font-semibold transition">{item.text}</h2>

            {/* On mobile: show image inline when tapped */}
            {activeIndex === index && (
              <div className="mt-3 md:hidden">
                <img
                  src={item.img}
                  alt={item.text}
                  className="w-full max-h-48 object-cover rounded-xl shadow-2xl"
                />
              </div>
            )}

            <p className="text-neutral-400 max-w-2xl mt-2 md:mt-3 text-sm md:text-base">
              {item.description}
            </p>

            <div className="flex flex-wrap gap-3 md:gap-4 mt-3 md:mt-4 text-xl md:text-2xl">
              {item.tech.map((techName, i) => {
                const tech = techIcons[techName];
                if (!tech) return null;
                const IconComponent = tech.icon;
                return (
                  <IconComponent
                    key={i}
                    className={`${tech.color} transition-all duration-300 hover:scale-125 hover:-translate-y-1`}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Floating Preview — desktop only */}
      <div
        ref={previewRef}
        className="hidden md:block fixed top-0 left-0 w-[270px] h-[230px] pointer-events-none opacity-0 scale-75 -translate-x-1/2 -translate-y-1/2"
      >
        <img
          ref={imgRef}
          src=""
          alt="preview"
          className="w-full h-full object-cover rounded-xl shadow-2xl"
        />
      </div>
    </div>
  );
}