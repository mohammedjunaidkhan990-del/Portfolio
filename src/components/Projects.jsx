import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "./FadeIn";
import { projects } from "../data";
import { FaGithub } from "react-icons/fa";
import { HiChevronDown } from "react-icons/hi";

export default function Projects() {
  const [expanded, setExpanded] = useState(null);

  return (
    <section id="Projects" className="py-24 px-6 bg-[#111118]">
      <div className="max-w-6xl mx-auto">
        <FadeIn direction="left">
          <h2 className="text-3xl font-bold text-[#e2e8f0] mb-2">Projects</h2>
          <div className="w-12 h-1 bg-[#06b6d4] rounded mb-10" />
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <FadeIn key={i} direction="scale" delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8, boxShadow: "0 20px 60px rgba(6,182,212,0.2)" }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="bg-[#0a0a0f] border border-[#0e3a4a] rounded-xl overflow-hidden flex flex-col h-full hover:border-[#06b6d4]/50 transition-colors"
              >
                <div className="relative h-44 overflow-hidden bg-[#071e26]">
                  <motion.img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.4 }}
                    onError={(e) => { e.target.style.display = "none"; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/70 to-transparent" />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-bold text-[#e2e8f0] text-base leading-snug">{project.name}</h3>
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ scale: 1.2, rotate: 8 }}
                      className="text-[#94a3b8] hover:text-[#06b6d4] transition-colors flex-shrink-0 mt-0.5"
                      aria-label="GitHub"
                    >
                      <FaGithub size={18} />
                    </motion.a>
                  </div>

                  <p className="text-[#94a3b8] text-sm leading-relaxed mb-4">{project.tagline}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t, ti) => (
                      <motion.span
                        key={t}
                        initial={{ opacity: 0, scale: 0.7 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false }}
                        transition={{ delay: ti * 0.03, type: "spring", stiffness: 300 }}
                        className="px-2 py-0.5 bg-[#06b6d4]/10 text-[#22d3ee] text-xs rounded border border-[#06b6d4]/20"
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>

                  <div className="mt-auto">
                    <button
                      onClick={() => setExpanded(expanded === i ? null : i)}
                      className="flex items-center gap-1 text-xs text-[#06b6d4] hover:text-[#22d3ee] font-medium transition-colors mb-2"
                    >
                      {expanded === i ? "Hide details" : "Show details"}
                      <motion.span animate={{ rotate: expanded === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                        <HiChevronDown size={14} />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {expanded === i && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden space-y-1.5"
                        >
                          {project.points.map((pt, j) => (
                            <motion.li
                              key={j}
                              initial={{ opacity: 0, x: -12 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: j * 0.07 }}
                              className="flex gap-2 text-[#94a3b8] text-xs leading-relaxed"
                            >
                              <span className="text-[#06b6d4] flex-shrink-0 mt-0.5">▹</span>
                              {pt}
                            </motion.li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>

                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-4 flex items-center justify-center gap-2 px-4 py-2 border border-[#06b6d4]/40 text-[#06b6d4] hover:bg-[#06b6d4]/10 rounded-lg text-sm font-medium transition-colors"
                  >
                    <FaGithub size={15} /> View on GitHub
                  </motion.a>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
