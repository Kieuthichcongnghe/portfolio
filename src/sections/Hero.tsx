import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import gsap from "gsap";

const roles = ["Data Analyst", "FinTech Builder", "Credit Risk", "Scholar"];

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // HLS setup
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const src =
      "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

    if (Hls.isSupported()) {
      const hls = new Hls({ autoStartLoad: true });
      hls.loadSource(src);
      hls.attachMedia(video);
      return () => hls.destroy();
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    }
  }, []);

  // role rotation
  useEffect(() => {
    const i = setInterval(() => {
      setRoleIndex((p) => (p + 1) % roles.length);
    }, 2000);
    return () => clearInterval(i);
  }, []);

  // GSAP entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".name-reveal", {
        opacity: 0,
        y: 50,
        duration: 1.2,
        delay: 0.1,
        ease: "power3.out",
      });

      gsap.from(".blur-in", {
        opacity: 0,
        y: 20,
        filter: "blur(10px)",
        duration: 1,
        stagger: 0.15,
        delay: 0.3,
        ease: "power3.out",
      });
    });
    return () => ctx.revert();
  }, []);

  const scrollDown = () => {
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <div className="blur-in text-xs text-white/50 uppercase tracking-[0.3em] mb-8">
          Portfolio &apos;26 · Ho Chi Minh City
        </div>

        <h1 className="name-reveal text-5xl md:text-7xl lg:text-8xl font-display italic mb-6 text-white drop-shadow-lg leading-[1.05]">
          Pham Ngoc
          <br />
          The Kieu
        </h1>

        <p className="blur-in text-white/60 text-sm md:text-base mb-12">
          A{" "}
          <span
            key={roleIndex}
            className="font-display italic text-white animate-role"
          >
            {roles[roleIndex]}
          </span>{" "}
          based in Ho Chi Minh City.
        </p>

        {/* Scroll hint */}
        <button
          onClick={scrollDown}
          aria-label="Scroll down"
          className="blur-in flex flex-col items-center gap-2 text-white/40 hover:text-white/80 transition-colors group"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-10 overflow-hidden relative">
            <div className="absolute inset-0 animate-scroll-down w-full bg-white/50" />
          </div>
        </button>
      </div>
    </section>
  );
}
