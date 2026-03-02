import { VenetianMask } from "lucide-react";
import SoundPlayer from "./SoundPlayer";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar({ accentColor }) {
  const location = useLocation();
  const currentPath = location.pathname;

  const [typedPath, setTypedPath] = useState("");

  useEffect(() => {
    let index = 0;
    setTypedPath("");

    const typing = setInterval(() => {
      index++;
      setTypedPath(currentPath.slice(0, index));
      if (index >= currentPath.length) clearInterval(typing);
    }, 100);

    return () => clearInterval(typing);
  }, [currentPath]);

  const navItems = [
    { path: "/", label: "home" },
    { path: "/about", label: "about" },
    { path: "/projects", label: "projects" },
  ];

  return (
    <nav className="text-white w-full max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6 mt-4 flex flex-col md:flex-row items-center justify-center md:justify-between gap-4">
      
      {/* Typed path */}
      <h2 className="text-xl md:text-xl font-mon whitespace-nowrap min-w-[120px] md:min-w-[150px] flex items-center justify-center md:justify-start">
        ~ {typedPath}
        <span className="inline-block w-[5px] h-[1.2em] bg-white ml-1 animate-pulse"></span>
      </h2>

      {/* Nav items */}
      <div className="flex flex-wrap justify-center md:justify-start items-center gap-6 md:gap-10 text-base md:text-lg w-full md:w-auto">
        {navItems.map(({ path, label }) => {
          const isActive = currentPath === path;

          return (
            <div
              key={path}
              className={`relative flex flex-col items-center ${!isActive ? "group" : ""}`}
            >
              <Link
                to={path}
                className="relative font-medium transition-colors duration-300"
              >
                {label}
                {!isActive && (
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent transition-all duration-500 group-hover:w-full"></span>
                )}
              </Link>

              {/* Tooltip for About */}
              {path === "/about" && !isActive && (
                <div className="absolute top-12 flex flex-col items-center gap-1 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <VenetianMask
                    size={18}
                    className="text-white/70 animate-[float_3s_ease-in-out_infinite]"
                  />
                  <span className="text-xs sm:text-sm text-white/60 tracking-wide whitespace-nowrap text-center">
                    A peek at me <br />beyond the screen
                  </span>
                </div>
              )}
            </div>
          );
        })}

        <div className="mt-2 md:mt-0">
          <SoundPlayer />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;