import { motion } from "framer-motion";
import { projects } from "../data";

const colSpans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];
const heights  = ["h-[420px]", "h-[420px]", "h-[420px]", "h-[420px]"];

const inView = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function Works() {
  return (
    <section id="work" className="py-12 md:py-16" style={{ backgroundColor: "hsl(0 0% 4%)" }}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">

        {/* Header */}
        <motion.div
          variants={inView} initial="hidden" whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-px" style={{ backgroundColor: "hsl(0 0% 12%)" }} />
              <span className="text-xs uppercase tracking-[0.3em]" style={{ color: "hsl(0 0% 53%)" }}>Selected Work</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight" style={{ color: "hsl(0 0% 96%)" }}>
              Featured{" "}
              <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}>projects</em>
            </h2>
            <p className="mt-3 text-sm max-w-sm" style={{ color: "hsl(0 0% 53%)" }}>
              A selection of projects I've built, from concept to launch.
            </p>
          </div>
          <a
            href="https://github.com/mohammedjunaidkhan990-del"
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-full text-sm px-6 py-3 border transition-all duration-300 gradient-border flex-shrink-0"
            style={{ borderColor: "hsl(0 0% 12%)", color: "hsl(0 0% 96%)", backgroundColor: "hsl(0 0% 4%)" }}
          >
            View all work <span>→</span>
          </a>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              variants={inView} initial="hidden" whileInView="visible"
              viewport={{ once: false, margin: "-80px" }}
              transition={{ delay: i * 0.1 }}
              className={`${colSpans[i % colSpans.length]} ${heights[i % heights.length]} group relative rounded-3xl overflow-hidden border cursor-pointer`}
              style={{ borderColor: "hsl(0 0% 12%)" }}
            >
              {/* Full-size image */}
              <img
                src={project.image}
                alt={project.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Halftone overlay */}
              <div
                className="absolute inset-0 opacity-10 mix-blend-multiply pointer-events-none"
                style={{
                  backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
                  backgroundSize: "4px 4px",
                }}
              />

              {/* Permanent bottom gradient + info */}
              <div
                className="absolute inset-x-0 bottom-0 p-5 pt-16"
                style={{ background: "linear-gradient(to top, hsl(0 0% 4%) 0%, transparent 100%)" }}
              >
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-medium text-sm mb-1" style={{ color: "hsl(0 0% 96%)" }}>{project.name}</h3>
                    <p className="text-xs" style={{ color: "hsl(0 0% 70%)" }}>{project.tagline}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {project.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="text-[10px] px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: "hsl(0 0% 12% / 0.8)", color: "hsl(0 0% 70%)" }}
                        >
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ backgroundColor: "hsl(0 0% 12% / 0.8)", color: "hsl(0 0% 70%)" }}>
                          +{project.tech.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-shrink-0 w-9 h-9 rounded-full border flex items-center justify-center text-xs transition-all duration-300 hover:border-[#89AACC] hover:text-[#89AACC]"
                    style={{ borderColor: "hsl(0 0% 30%)", color: "hsl(0 0% 70%)", backgroundColor: "hsl(0 0% 4% / 0.6)" }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    ↗
                  </a>
                </div>
              </div>

              {/* Hover overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm flex items-center justify-center"
                style={{ backgroundColor: "hsl(0 0% 4% / 0.5)" }}
              >
                <div
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
                  style={{ backgroundColor: "hsl(0 0% 96%)", color: "hsl(0 0% 4%)" }}
                >
                  View —{" "}
                  <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}>{project.name}</em>
                  <span>↗</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
