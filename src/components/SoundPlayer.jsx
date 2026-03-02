import { useState, useRef, useEffect } from "react";
import { Volume, VolumeX } from "lucide-react";
import soundFile from "../assets/audio.mp3";

export default function SoundPlayer() {
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(0.25);
  const [showSlider, setShowSlider] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.loop = true;
    audioRef.current.volume = volume;
    audioRef.current.muted = true; 
    audioRef.current.play().catch(() => {});
  }, []);

  const toggleMute = () => {
    if (!audioRef.current) return;

    if (isMuted) {
      audioRef.current.muted = false;
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.muted = true;
    }

    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;

      if (newVolume > 0 && audioRef.current.muted) {
        audioRef.current.muted = false;
        setIsMuted(false);
      }

      if (newVolume === 0) {
        audioRef.current.muted = true;
        setIsMuted(true);
      }
    }
  };

  return (
    <div
      className="relative flex items-center"
      onMouseEnter={() => setShowSlider(true)}
      onMouseLeave={() => setShowSlider(false)}
    >
      {/* Mute/Unmute button */}
      <button
        onClick={toggleMute}
        title={isMuted ? "Unmute sound" : "Mute sound"}
        className="p-1 rounded hover:bg-white/20 transition"
      >
        {isMuted ? (
          <VolumeX size={20} className="text-white" />
        ) : (
          <Volume size={20} className="text-white" />
        )}
      </button>

      {/* Slider horizontally next to icon*/}
      <div
        className={`ml-2 transition-all duration-500 ease-in-out -translate-y-1/2 flex items-center
          ${showSlider ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        style={{ top: "50%", position: "relative" }} 
      >
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
          className="w-24 h-1 rounded-lg accent-white"
        />
      </div>

      <audio ref={audioRef} src={soundFile} />
    </div>
  );
}