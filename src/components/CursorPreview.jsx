import iyoraBanner from "../assets/iyoraBanner.png";
import immuneDefenderBanner from "../assets/immuneDefenderBanner.png";
import portfolioBanner from "../assets/13.jpg";
import bleachBanner from "../assets/50.webp";

import {
  FaReact,
  FaNodeJs,
  FaPython,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiGreensock,
} from "react-icons/si";

export default function CursorPreview({ accentColor }) {
  const effectiveAccent =
    accentColor?.toLowerCase() === "#ffffff" ? "#a6da95" : accentColor;

  const techIcons = {
    React: { icon: FaReact, color: "text-cyan-400" },
    Tailwind: { icon: SiTailwindcss, color: "text-sky-400" },
    "Express.js": { icon: SiExpress, color: "text-neutral-300" },
    "Node.js": { icon: FaNodeJs, color: "text-green-500" },
    MongoDB: { icon: SiMongodb, color: "text-emerald-500" },
    GSAP: { icon: SiGreensock, color: "text-lime-400" },
    Python: { icon: FaPython, color: "text-blue-400" },
  };

  const projects = [
    {
      title: "Iyora",
      image: iyoraBanner,
      description:
        "Fashion e-commerce project built with a modern frontend and backend stack, focused on polished motion and a cinematic storefront feel.",
      tech: ["React", "Tailwind", "Express.js", "Node.js", "MongoDB", "GSAP"],
      tags: [
        { label: "in progress" },
        { label: "not hosted" },
      ],
      featured: true,
    },
    {
      title: "Immune Defender",
      image: immuneDefenderBanner,
      description:
        "A Python terminal-style defense game built around responsive gameplay, retro visual energy, and a focused arcade loop.",
      tech: ["Python"],
      tags: [
        { label: "terminal game" },
        {
          label: "github",
          href: "https://github.com/Kysef/Immune-Defender",
        },
      ],
      featured: true,
    },
    {
      title: "My Portfolio",
      image: portfolioBanner,
      description:
        "A personal portfolio with a dark terminal-inspired aesthetic, interactive particles, theme switching, and smooth visual presentation.",
      tech: ["React", "Tailwind", "GSAP"],
      tags: [
        { label: "personal" },
        { label: "ui" },
        {
          label: "github",
          href: "https://github.com/Kysef",
        },
      ],
      featured: false,
    },
    {
      title: "Bleachdle",
      image: bleachBanner,
      description:
        "A Bleach-inspired guessing game with a focused interface, lightweight interactions, and both source code and hosted deployment.",
      tech: ["React", "Tailwind"],
      tags: [
        {
          label: "live",
          href: "https://bleachdle.netlify.app/",
        },
        {
          label: "github",
          href: "https://github.com/Kysef/Bleachdle",
        },
      ],
      featured: false,
    },
  ];

  const featuredProjects = projects.filter((p) => p.featured);
  const secondaryProjects = projects.filter((p) => !p.featured);

  const tagStyle = {
    color: effectiveAccent,
    borderColor: `${effectiveAccent}66`,
    backgroundColor: `${effectiveAccent}10`,
  };

  const renderTag = (tag, index) => {
    const baseClass =
      "text-[10px] uppercase tracking-wider px-2.5 py-1 border inline-flex items-center transition";

    if (tag.href) {
      return (
        <a
          key={`${tag.label}-${index}`}
          href={tag.href}
          target="_blank"
          rel="noreferrer"
          className={`${baseClass} hover:bg-white/5`}
          style={tagStyle}
        >
          {tag.label}
        </a>
      );
    }

    return (
      <span
        key={`${tag.label}-${index}`}
        className={baseClass}
        style={tagStyle}
      >
        {tag.label}
      </span>
    );
  };

  return (
    <section className="w-full px-4 md:px-8 lg:px-16 py-16 md:py-20 font-mono relative z-10">
      <div className="w-full max-w-6xl mx-auto">
        <div className="mb-10 md:mb-14">
          <p
            className="text-[10px] md:text-xs uppercase tracking-[0.28em] mb-3"
            style={{ color: effectiveAccent }}
          >
            PROJECTS_INDEX
          </p>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase leading-[0.9] tracking-tight text-white">
            DEPLOYED_
            <br />
            <span
              className="inline-block"
              style={{
                color: effectiveAccent,
                textShadow: `0 0 10px ${effectiveAccent}25`,
              }}
            >
              RESOURCES
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm md:text-base text-neutral-400 leading-relaxed">
            A selected collection of projects spanning web interfaces, game
            development, and personal experiments with clean visual direction.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 mb-10">
          {featuredProjects.map((project, index) => (
            <article
              key={project.title}
              className={index === 0 ? "lg:col-span-7" : "lg:col-span-5"}
            >
              <div className="group">
                <div className="overflow-hidden border border-white/10 bg-white/5">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-[220px] sm:h-[280px] md:h-[360px] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="pt-5">
                  <h3 className="text-xl md:text-2xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm text-neutral-400 leading-relaxed max-w-md">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tags.map(renderTag)}
                  </div>

                  <div className="flex flex-wrap gap-3 mt-4 text-lg">
                    {project.tech.map((techName, i) => {
                      const tech = techIcons[techName];
                      if (!tech) return null;
                      const IconComponent = tech.icon;
                      return (
                        <IconComponent
                          key={i}
                          className={`${tech.color} transition-transform duration-300 hover:scale-110`}
                          title={techName}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {secondaryProjects.map((project) => (
            <article
              key={project.title}
              className="border-t border-white/10 pt-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] md:grid-cols-[140px_1fr] gap-5 items-start">
                <div className="overflow-hidden border border-white/10 bg-white/5 h-full">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tags.map(renderTag)}
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tech.map((techName, i) => {
                      const tech = techIcons[techName];
                      if (!tech) return null;
                      const IconComponent = tech.icon;
                      return (
                        <IconComponent
                          key={i}
                          className={`${tech.color} text-base md:text-lg`}
                          title={techName}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}