
"use client";
import Image from "next/image";
import React, { useEffect } from "react";

const Hero = () => {

  useEffect(() => {
    const dot = document.createElement("div");
    const ring = document.createElement("div");

    dot.className = "cursor-dot";
    ring.className = "cursor-ring";

    document.body.appendChild(dot);
    document.body.appendChild(ring);
    
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    const move = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      dot.style.left = mouseX + "px";
      dot.style.top = mouseY + "px";
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      ring.style.left = ringX + "px";
      ring.style.top = ringY + "px";

      requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", move);
    animate();

    return () => {
      document.removeEventListener("mousemove", move);
      document.body.removeChild(dot);
      document.body.removeChild(ring);
    };
  }, []);

  return (
    <>
      {/* Cursor */}
      <style jsx global>{`
        body { cursor: none; }

        .cursor-dot {
          position: fixed;
          width: 6px;
          height: 6px;
          background: white;
          border-radius: 50%;
          pointer-events: none;
          transform: translate(-50%, -50%);
          z-index: 9999;
        }

        .cursor-ring {
          position: fixed;
          width: 28px;
          height: 28px;
          border: 1.5px solid rgba(255,255,255,0.5);
          border-radius: 50%;
          pointer-events: none;
          transform: translate(-50%, -50%);
          z-index: 9998;
        }
      `}</style>

      <div className="h-[700px] w-full bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81] max-lg:h-[900px] max-md:h-[750px] relative overflow-hidden">

        {/* Glow Background */}
        <div className="absolute w-[500px] h-[500px] bg-purple-600/30 blur-[150px] top-[-100px] left-[-100px]"></div>
        <div className="absolute w-[400px] h-[400px] bg-cyan-400/30 blur-[120px] bottom-[-100px] right-[-100px]"></div>

        <div className="grid grid-cols-3 items-center justify-items-center px-10 gap-x-10 max-w-screen-2xl mx-auto h-full max-lg:grid-cols-1 max-lg:py-10 max-lg:gap-y-10">
          
          {/* Text Section */}
          <div className="flex flex-col gap-y-6 max-lg:order-last col-span-2">
            
            <h1 className="text-6xl font-extrabold mb-3 max-xl:text-5xl max-md:text-4xl max-sm:text-3xl leading-tight">
              <span className="bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-400 text-transparent bg-clip-text">
                Elevate Your Digital Experience
              </span>
              <span className="block text-white text-4xl mt-2 max-md:text-3xl max-sm:text-2xl">
                Built for the Next Generation
              </span>
            </h1>

            <p className="text-gray-300 max-sm:text-sm leading-relaxed max-w-2xl">
              Discover a new standard of innovation where performance meets 
              aesthetics. Our smart products are designed to enhance your lifestyle 
              with seamless functionality, elegant design, and powerful technology.
            </p>

            <div className="flex gap-x-3 max-lg:flex-col max-lg:gap-y-2">
              <button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold px-12 py-3 rounded-xl shadow-xl hover:scale-105 transition duration-300">
                BUY NOW
              </button>
              <button className="bg-white/10 backdrop-blur-lg text-white font-bold px-12 py-3 rounded-xl border border-white/20 hover:bg-white/20 hover:scale-105 transition duration-300">
                LEARN MORE
              </button>
            </div>

          </div>

          {/* 🔥 IMAGE SECTION (UPGRADED DESIGN) */}
          <div className="relative flex items-center justify-center">

            {/* Glow Ring */}
            <div className="absolute w-[420px] h-[420px] bg-gradient-to-r from-cyan-400/30 to-purple-500/30 blur-3xl rounded-full animate-pulse"></div>

            {/* Rotating Border Effect */}
            <div className="absolute w-[380px] h-[380px] rounded-full border border-white/10 animate-spin-slow"></div>

            {/* Glass Circle */}
            <div className="absolute w-[360px] h-[360px] rounded-full bg-white/5 backdrop-blur-xl border border-white/10"></div>

            {/* Product Image */}
            <Image
              src="/watch for banner.png"
              width={400}
              height={400}
              alt="smart watch"
              className="relative z-10 max-md:w-[300px] max-md:h-[300px] max-sm:h-[250px] max-sm:w-[250px] w-auto h-auto drop-shadow-[0_30px_80px_rgba(0,255,255,0.4)] hover:scale-110 transition duration-500"
            />

          </div>

        </div>
      </div>

      {/* 🔥 Extra Animation */}
      <style jsx global>{`
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .animate-spin-slow {
          animation: spinSlow 15s linear infinite;
        }
      `}</style>
    </>
  );
};

export default Hero;