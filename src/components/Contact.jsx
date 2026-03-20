import React from "react";
import { Palette, Mail } from "lucide-react";

const Contact = ({ accentColor, setAccentColor }) => {
  const colorOptions = [
    { bg: "bg-[#d6c1b8]", hex: "#d6c1b8" },
    { bg: "bg-[#c5a9a4]", hex: "#c5a9a4" },
    { bg: "bg-[#d1a3c4]", hex: "#d1a3c4" },
    { bg: "bg-[#c6a0f6]", hex: "#c6a0f6" },
    { bg: "bg-[#ee99a0]", hex: "#ee99a0" },
    { bg: "bg-[#f5a97f]", hex: "#f5a97f" },
    { bg: "bg-[#eed49f]", hex: "#eed49f" },
    { bg: "bg-[#a6da95]", hex: "#a6da95" },
    { bg: "bg-[#8bd5ca]", hex: "#8bd5ca" },
    { bg: "bg-[#91d7e3]", hex: "#91d7e3" },
    { bg: "bg-[#7dc4e4]", hex: "#7dc4e4" },
    { bg: "bg-[#8aadf4]", hex: "#8aadf4" },
    { bg: "bg-[#b7bdf8]", hex: "#b7bdf8" },
    { bg: "bg-white", hex: "#ffffff" },
    { bg: "bg-rose-400/50", hex: "#fb718580" },
  ];

  const handleEmailClick = () => {
    window.location.href = "mailto:elbennaniyoussef179@gmail.com";
  };

  return (
    <div className="w-full flex justify-center items-center md:py-8 pb-24 font-mono px-4 relative z-20">
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 w-full max-w-2xl">
        <div className="w-full md:w-[340px] bg-[#181926] border border-[#24273a] rounded-2xl p-6 flex flex-col shadow-lg">
          <div className="flex items-center gap-2 mb-6">
            <Palette size={18} style={{ color: accentColor }} />
            <h3 className="text-md font-bold text-[#cad3f5]">Theme Color</h3>
          </div>

          <div className="grid grid-cols-5 gap-4 mb-6">
            {colorOptions.map((color, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setAccentColor(color.hex)}
                className={`${color.bg} h-8 w-8 rounded-lg transition-all duration-200 hover:scale-110 active:scale-95 ${
                  accentColor === color.hex
                    ? "ring-2 ring-offset-2 ring-offset-[#181926] ring-white"
                    : ""
                }`}
                aria-label={`Select color ${color.hex}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 mt-auto pt-4 border-t border-[#24273a]">
            <p className="text-xs text-[#939ab7]">
              Current Accent:{" "}
              <span style={{ color: accentColor }}>
                {accentColor.toUpperCase()}
              </span>
            </p>
          </div>
        </div>

        <div className="w-full md:w-[340px] md:h-[300px] bg-[#181926] border border-[#24273a] rounded-2xl p-6 flex flex-col justify-between shadow-lg text-[#cad3f5]">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Mail size={18} style={{ color: accentColor }} />
              <h3 className="text-md font-bold">Let's Connect</h3>
            </div>

            <p className="text-[#939ab7] text-sm leading-relaxed">
              Always open to{" "}
              <span
                style={{ color: accentColor }}
                className="font-bold transition-colors duration-300"
              >
                interesting projects
              </span>{" "}
              and meaningful{" "}
              <span
                style={{ color: accentColor }}
                className="font-bold transition-colors duration-300"
              >
                conversations
              </span>
              .
            </p>
          </div>

          <button
            type="button"
            onClick={handleEmailClick}
            style={{ backgroundColor: accentColor }}
            className="w-full mt-6 md:mt-0 text-[#181926] font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-md cursor-pointer"
          >
            <Mail size={18} />
            Contact Me
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;