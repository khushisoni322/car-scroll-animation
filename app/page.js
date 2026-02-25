"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const containerRef = useRef(null);
  const carRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // 1. Premium Smooth Scroll (Lenis)
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      // 2. Entrance Animation
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      
      tl.fromTo(textRef.current, 
        { y: 100, opacity: 0, letterSpacing: "2em" }, 
        { y: 0, opacity: 0.1, letterSpacing: "1.5rem", duration: 2 }
      )
      .fromTo(".stat-item", 
        { y: 40, opacity: 0 }, 
        { y: 0, opacity: 1, stagger: 0.2, duration: 1 }, 
        "-=1.5"
      )
      .fromTo(carRef.current, 
        { x: -300, opacity: 0, scale: 0.8 }, 
        { x: 0, opacity: 1, scale: 1, duration: 1.5 }, 
        "-=1.8"
      );

      // 3. Scroll-Driven Hero Animation
      gsap.to(carRef.current, {
        x: "60vw",
        rotate: 3,
        scale: 1.1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
          pin: true,
        }
      });
    });

    return () => {
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  return (
    <main className="bg-[#050505] min-h-screen">
      <section ref={containerRef} className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        {/* Elite Background Text */}
        <h1 
          ref={textRef} 
          className="absolute inset-0 flex items-center justify-center text-white text-[12vw] font-black text-center z-0 pointer-events-none select-none uppercase leading-[0.8]"
        >
          WELCOME <br/> ITZFIZZ
        </h1>

        {/* The Car (Centered and Fluid) */}
        <div 
          ref={carRef}
          className="relative z-10 w-[90%] max-w-[850px] flex justify-center"
        >
          <img 
            src="/car2.png" 
            alt="Elite Car" 
            className="w-full h-auto object-contain drop-shadow-[0_40px_60px_rgba(255,255,255,0.15)]"
          />
        </div>

        {/* Professional Metrics */}
        <div className="absolute bottom-16 flex gap-16 md:gap-32 z-20">
          {[
            { label: "Performance", value: "98%" },
            { label: "Response", value: "0.1s" },
            { label: "Reliability", value: "100%" }
          ].map((item, index) => (
            <div key={index} className="stat-item flex flex-col items-center">
              <span className="text-4xl md:text-6xl font-bold text-white tracking-tighter">
                {item.value}
              </span>
              <span className="text-[10px] uppercase tracking-[0.5em] text-zinc-500 font-medium mt-3">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div className="absolute bottom-6 flex flex-col items-center gap-2 opacity-30">
           <div className="w-[1px] h-10 bg-gradient-to-b from-transparent to-white"></div>
           <p className="text-[8px] tracking-[0.6em] text-white uppercase font-bold">Scroll Down</p>
        </div>
      </section>

      {/* Extra Section for Scroll Depth */}
      <section className="h-screen bg-black flex items-center justify-center">
        <h2 className="text-zinc-800 text-4xl font-light tracking-[2em] uppercase">iTZFiZZ for Speed</h2>
      </section>
    </main>
  );
}