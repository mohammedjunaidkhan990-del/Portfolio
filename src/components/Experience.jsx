import { motion } from "framer-motion";
import FadeIn from "./FadeIn";
import { experience } from "../data";
import { HiBriefcase } from "react-icons/hi";

export default function Experience() {
  return (
    <section id="Experience" className="py-24 px-6 bg-[#111118]">
      <div className="max-w-4xl mx-auto">
        <FadeIn direction="left">
          <h2 className="text-3xl font-bold text-[#e2e8f0] mb-2">Experience</h2>
          <div className="w-12 h-1 bg-[#06b6d4] rounded mb-10" />
        </FadeIn>

        <div className="relative pl-6 border-l-2 border-[#0e3a4a]">
          {experience.map((exp, i) => (
            <FadeIn key={i} direction="left" delay={i * 0.15}>
              <div className="relative mb-10 last:mb-0">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="absolute -left-[29px] top-1 w-4 h-4 rounded-full bg-[#06b6d4] border-2 border-[#111118] shadow-lg shadow-[#06b6d4]/50"
                />
                <motion.div
                  className="absolute -left-[33px] top-[-3px] w-6 h-6 rounded-full border border-[#06b6d4]/40"
                  animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                />

                <motion.div
                  whileHover={{ x: 4, boxShadow: "0 8px 32px rgba(6,182,212,0.15)" }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="bg-[#0a0a0f] border border-[#0e3a4a] rounded-xl p-6 hover:border-[#06b6d4]/50 transition-colors"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      <HiBriefcase className="text-[#06b6d4]" size={18} />
                      <h3 className="font-bold text-[#e2e8f0] text-lg">{exp.company}</h3>
                    </div>
                    <span className="text-xs text-[#06b6d4] bg-[#06b6d4]/10 px-2 py-1 rounded font-medium">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-[#22d3ee] font-medium mb-1">{exp.role}</p>
                  <p className="text-xs text-[#94a3b8] mb-4 italic">{exp.note}</p>
                  <ul className="space-y-2">
                    {exp.points.map((pt, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ delay: j * 0.08, duration: 0.4 }}
                        className="flex gap-2 text-[#94a3b8] text-sm"
                      >
                        <span className="text-[#06b6d4] mt-1 flex-shrink-0">▹</span>
                        {pt}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
