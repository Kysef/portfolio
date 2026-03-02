import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import Preloader from "./components/Preload";

import Layout from "./views/Layout";
import AboutDetails from "./views/AboutDetails";
import ProjectsDetails from "./views/projectsDetails";

function App() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const [init, setInit] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [accentColor, setAccentColor] = useState(
    () => localStorage.getItem("themeColor") || "#EE99A0"
  );

  useEffect(() => {
    localStorage.setItem("themeColor", accentColor);
  }, [accentColor]);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  return (
    <>
      {!isReady && <Preloader onFinish={() => setIsReady(true)} />}

      <div
        className={`transition-opacity duration-1000 ${
          isReady ? "opacity-100" : "opacity-0 pointer-events-none"
        } bg-[#0a0a0a] text-white relative w-full overflow-x-hidden
        ${
          isHome
            ? "min-h-screen"
            : "min-h-screen md:h-screen md:overflow-hidden"
        }`}
      >
        {/* Scroll progress only on home */}
        {isHome && <ScrollProgress accentColor={accentColor} />}

        {init && (
          <Particles
            id="tsparticles"
            className="fixed inset-0 z-0 pointer-events-none"
            options={{
              fullScreen: { enable: false },
              fpsLimit: 120,
              interactivity: {
                events: { onHover: { enable: true, mode: "grab" } },
                modes: {
                  grab: { distance: 200, links: { opacity: 0.5 } },
                },
              },
              particles: {
                color: { value: "#ffffff" },
                links: {
                  color: "#ffffff",
                  distance: 150,
                  enable: true,
                  opacity: 0.1,
                  width: 1,
                },
                move: {
                  enable: true,
                  speed: 0.6,
                  outModes: { default: "out" },
                },
                number: {
                  density: { enable: true, area: 800 },
                  value: 100,
                },
                opacity: { value: { min: 0.1, max: 0.3 } },
                size: { value: { min: 1, max: 2 } },
              },
              detectRetina: true,
            }}
          />
        )}

        <Navbar accentColor={accentColor} />

        <div className="relative z-10 flex flex-col px-4 md:px-8 lg:px-16">
          <Routes>
            <Route
              path="/"
              element={
                <div className="min-h-screen flex flex-col items-center justify-center w-full">
                  <Layout
                    accentColor={accentColor}
                    setAccentColor={setAccentColor}
                  />
                </div>
              }
            />

            <Route
              path="/about"
              element={
                <div className="flex flex-col w-full">
                  <AboutDetails />
                </div>
              }
            />

            <Route
              path="/projects"
              element={
                <div className="flex flex-col w-full">
                  <ProjectsDetails />
                </div>
              }
            />
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App;