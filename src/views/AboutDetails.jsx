import React, { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

import aboutPageIcon from "../assets/61.jpg";
import aboutPageBanner from "../assets/108.jpg";

import hw from "../assets/hw.webp";
import bb from "../assets/bb.webp";
import ds2 from "../assets/ds2.jpg";
import ds3 from "../assets/ds3.jpg";
import stardew from "../assets/stardewvalley.webp";
import sekiro from "../assets/sekiro.jpg";
import castlevania from "../assets/castlevania.png";
import p4g from "../assets/p4g.avif";

function GameImage({ src, alt, title }) {
  return (
    <motion.img
      src={src}
      alt={alt}
      title={title}
      className="rounded-lg object-cover cursor-pointer w-full aspect-[3/4]"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
    />
  );
}

const SOFT_SKILLS = [
  "Problem Solver",
  "Team Player",
  "Adaptable",
  "Communicator",
  "Critical Thinker",
  "Stress management",
];

const pageReveal = {
  hidden: { opacity: 0, scale: 0.98 },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.4,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

function AboutDetails() {
  const [activeTab, setActiveTab] = useState("About Me");
  const tabs = ["About Me", "Education", "Experience", "Favorite Games"];

  const favoriteGames = [
    { src: bb, title: "bloodborne" },
    { src: ds2, title: "Dark Souls II" },
    { src: ds3, title: "Dark Souls III" },
    { src: stardew, title: "stardew valley" },
    { src: sekiro, title: "sekiro" },
    { src: castlevania, title: "castlevania" },
    { src: hw, title: "hollow knight" },
    { src: p4g, title: "Persona 4 Golden" },
  ];

  return (
    <motion.div
      className="min-h-screen w-full flex items-center justify-center text-white px-4 md:px-16 lg:px-24 py-8 md:py-0 lg:pb-24"
      variants={pageReveal}
      initial="hidden"
      animate="show"
    >
      <div className="flex flex-col md:flex-row w-full max-w-5xl md:h-[72vh] lg:h-[510px] rounded-xl overflow-hidden border border-white/6">

        {/* LEFT SIDEBAR */}
        <motion.div
          className="w-full md:w-2/5 flex flex-col border-b md:border-b-0 md:border-r border-white/6"
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 70,
            damping: 18,
            delay: 0.2,
          }}
        >
          <div className="relative">
            <motion.img
              src={aboutPageBanner}
              alt="Banner"
              className="w-full h-20 md:h-24 object-cover"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2 }}
            />
            <div className="absolute -bottom-10 left-5">
              <motion.img
                src={aboutPageIcon}
                alt="Avatar"
                className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-[6px] border-[#0d0e11]"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 12,
                  delay: 0.6,
                }}
              />
            </div>
          </div>

          <motion.div
            className="mt-14 px-5 pb-6 flex flex-col gap-4 text-sm"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={fadeUp}>
              <h2 className="text-lg md:text-xl font-bold">
                El Bennani Youssef
              </h2>
              <p className="text-gray-500 text-xs">
                I'd rather die before I come in last • يُوسُف
              </p>
            </motion.div>

            <motion.div variants={fadeUp}>
              <h3 className="text-xs text-gray-500">Last updated</h3>
              <p className="text-gray-300 text-xs">3 March 2026</p>
            </motion.div>

            <motion.div className="flex flex-wrap gap-2" variants={fadeUp}>
              {SOFT_SKILLS.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-gray-300 bg-zinc-900"
                >
                  <span className="w-2 h-2 rounded-full bg-red-400/60 shrink-0" />
                  {skill}
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp}>
              <h3 className="text-xs text-gray-500 mb-2">Connections</h3>
              <div className="flex flex-col gap-2">
                <a
                  href="https://github.com/Kysef"
                  target="_blank"
                  className="flex items-center gap-2 text-gray-300 text-sm"
                >
                  <FaGithub size={16} />
                  GitHub
                </a>
                <a
                  href="https://ma.linkedin.com/in/youssef-el-bennani"
                  target="_blank"
                  className="flex items-center gap-2 text-gray-300 text-sm"
                >
                  <FaLinkedin size={16} />
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* RIGHT PANEL */}
        <motion.div
          className="w-full md:w-3/5 p-5 md:p-6 flex flex-col"
          style={{ background: "rgba(10,11,14,0.82)" }}
          initial={{ x: 80, opacity: 0, filter: "blur(6px)" }}
          animate={{ x: 0, opacity: 1, filter: "blur(0px)" }}
          transition={{
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.25,
          }}
        >
          <div className="flex gap-6 border-b border-white/10 pb-2 mb-4 text-xs md:text-sm font-semibold uppercase tracking-wide">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-1 transition ${
                  activeTab === tab
                    ? "border-b-2 border-white text-white"
                    : "text-gray-500 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-hidden md:overflow-auto">

            {activeTab === "About Me" && (
              <div className="text-gray-400 text-sm md:text-[13px] leading-relaxed space-y-4">
                <div className="flex flex-col md:flex-row md:justify-between gap-2">
                  <p className="md:max-w-[65%]">
                    Third-year Software Engineering student @ISMAGI,
                    focused on becoming a data scientist.
                  </p>
                  <span className="text-white text-xs font-semibold">
                    Morocco · Rabat / Kenitra / Salé
                  </span>
                </div>
                <p>
                  I enjoy building things that work well — clean structure,
                  solid logic, and thoughtful design. If I commit to finishing
                  something, I see it through.
                </p>
                <p>
                  Outside of tech, I lift heavy. Training keeps me disciplined
                  and consistent — the same mindset I bring to learning and
                  building.
                </p>
                <p>Always improving. Always curious. Always building.</p>
              </div>
            )}

            {activeTab === "Education" && (
              <motion.div
                className="text-gray-400 text-sm space-y-8"
                variants={staggerContainer}
                initial="hidden"
                animate="show"
              >
                <motion.div variants={fadeUp}>
                  <h3 className="text-white font-semibold">
                    Computer Engineering Degree | October 2025 – Present
                  </h3>
                  <p className="text-gray-500 text-xs italic">
                    Higher Institute of Management, Administration and Computer Engineering (ISMAGI)
                  </p>
                  <p className="mt-2">
                    Relevant coursework: Power BI, QlikView, Figma, PHP, CodeIgniter 4.
                  </p>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <h3 className="text-white font-semibold">
                    Specialized Technician in Development | September 2021 – July 2023
                  </h3>
                  <p className="text-gray-500 text-xs italic">
                    Specialized Institute of Applied Technology – Hay Salam, Salé
                  </p>
                  <p className="mt-2">
                    React.js, HTML, CSS, Sass, Tailwind CSS, JavaScript,
                    Node.js, Express.js, MongoDB, MySQL, Git, UML.
                  </p>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <h3 className="text-white font-semibold">
                    Baccalaureate in Physical Sciences | September 2020 – June 2021
                  </h3>
                  <p className="text-gray-500 text-xs italic">
                    Groupe Scolaire Al Qods
                  </p>
                </motion.div>
              </motion.div>
            )}

            {activeTab === "Favorite Games" && (
              <motion.div
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 py-2"
                variants={staggerContainer}
                initial="hidden"
                animate="show"
              >
                {favoriteGames.map(({ src, title }, i) => (
                  <motion.div key={i} variants={fadeUp}>
                    <GameImage src={src} alt={title} title={title} />
                  </motion.div>
                ))}
              </motion.div>
            )}

          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default AboutDetails;