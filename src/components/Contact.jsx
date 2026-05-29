import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import { personal } from "../data";

const SOCIALS = [
  { label: "GitHub", href: personal.github },
  { label: "LinkedIn", href: personal.linkedin },
  { label: "Email", href: `mailto:${personal.email}` },
];

export default function Contact() {
  const marqueeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" className="pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden" style={{ backgroundColor: "hsl(0 0% 4%)" }}>

      {/* Marquee */}
      <div className="overflow-hidden mb-16 md:mb-24">
        <div ref={marqueeRef} className="flex whitespace-nowrap">
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="text-5xl md:text-7xl lg:text-8xl font-display italic mr-8 flex-shrink-0"
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: "italic",
                color: i % 2 === 0 ? "hsl(0 0% 96%)" : "hsl(0 0% 12%)",
              }}
            >
              BUILDING THE FUTURE •{" "}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-16 md:mb-24"
        >
          <p className="text-xs uppercase tracking-[0.3em] mb-6" style={{ color: "hsl(0 0% 53%)" }}>
            Let's work together
          </p>
          <h2
            className="text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tight mb-10"
            style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: "hsl(0 0% 96%)" }}
          >
            Get in touch
          </h2>
          <a
            href={`mailto:${personal.email}`}
            className="relative inline-flex items-center gap-2 rounded-full text-sm px-8 py-4 font-medium transition-all duration-300 hover:scale-105 gradient-border"
            style={{ backgroundColor: "hsl(0 0% 8%)", color: "hsl(0 0% 96%)", border: "1px solid hsl(0 0% 12%)" }}
          >
            {personal.email} <span>↗</span>
          </a>
        </motion.div>

        {/* Footer bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t"
          style={{ borderColor: "hsl(0 0% 12%)" }}
        >
          {/* Availability */}
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full animate-pulse-dot"
              style={{ backgroundColor: "#4ade80" }}
            />
            <span className="text-xs" style={{ color: "hsl(0 0% 53%)" }}>Available for projects</span>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-4">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.label !== "Email" ? "_blank" : undefined}
                rel="noreferrer"
                className="text-xs transition-colors duration-200"
                style={{ color: "hsl(0 0% 53%)" }}
                onMouseEnter={(e) => e.currentTarget.style.color = "hsl(0 0% 96%)"}
                onMouseLeave={(e) => e.currentTarget.style.color = "hsl(0 0% 53%)"}
              >
                {s.label}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <span className="text-xs" style={{ color: "hsl(0 0% 53%)" }}>
            © 2025 Mohammed Junaid Khan
          </span>
        </div>
      </div>
    </section>
  );
}
