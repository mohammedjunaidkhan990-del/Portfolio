import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";

const ROLES = ["Creative", "Fullstack", "Founder", "Scholar"];
const RESUME = "/Junaid_md_khan_FullStackDeveloper_Resume.pdf";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % ROLES.length), 2000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".name-reveal", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.2, delay: 0.1 });
      tl.fromTo(".blur-in",
        { opacity: 0, filter: "blur(10px)", y: 20 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.1 },
        "-=0.8"
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Background — static dark gradient since no HLS video needed */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 50% 40%, hsl(0 0% 10%) 0%, hsl(0 0% 4%) 70%)",
          }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(hsl(0 0% 96%) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 96%) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-48" style={{ background: "linear-gradient(to top, hsl(0 0% 4%), transparent)" }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <p className="blur-in text-xs uppercase tracking-[0.3em] mb-8" style={{ color: "hsl(0 0% 53%)" }}>
          Available for work · Bangalore, India
        </p>

        <h1
          className="name-reveal text-6xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tight mb-6"
          style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: "hsl(0 0% 96%)" }}
        >
          Mohammed<br />Junaid Khan
        </h1>

        <p className="blur-in text-base md:text-lg mb-4" style={{ color: "hsl(0 0% 53%)" }}>
          A{" "}
          <span
            key={roleIndex}
            className="animate-role-fade-in inline-block"
            style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: "hsl(0 0% 96%)" }}
          >
            {ROLES[roleIndex]}
          </span>
          {" "}developer based in Bangalore.
        </p>

        <p className="blur-in text-sm md:text-base max-w-md mx-auto mb-12" style={{ color: "hsl(0 0% 53%)" }}>
          Building scalable microservices and modern web applications with Spring Boot, React, and AI integrations.
        </p>

        <div className="blur-in inline-flex flex-wrap gap-4 justify-center">
          {/* See Works */}
          <a
            href="#work"
            onClick={(e) => { e.preventDefault(); document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }); }}
            className="relative rounded-full text-sm px-7 py-3.5 font-medium transition-all duration-300 hover:scale-105 group gradient-border"
            style={{ backgroundColor: "hsl(0 0% 96%)", color: "hsl(0 0% 4%)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "hsl(0 0% 4%)";
              e.currentTarget.style.color = "hsl(0 0% 96%)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "hsl(0 0% 96%)";
              e.currentTarget.style.color = "hsl(0 0% 4%)";
            }}
          >
            See Works
          </a>

          {/* Reach out */}
          <a
            href="mailto:Junaidkhan91020@gmail.com"
            className="relative rounded-full text-sm px-7 py-3.5 font-medium transition-all duration-300 hover:scale-105 gradient-border"
            style={{ border: "2px solid hsl(0 0% 12%)", backgroundColor: "hsl(0 0% 4%)", color: "hsl(0 0% 96%)" }}
          >
            Reach out ↗
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="text-xs uppercase tracking-[0.2em]" style={{ color: "hsl(0 0% 53%)" }}>Scroll</span>
        <div className="relative w-px h-10 overflow-hidden" style={{ backgroundColor: "hsl(0 0% 12%)" }}>
          <div className="absolute inset-x-0 h-4 accent-gradient animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}
