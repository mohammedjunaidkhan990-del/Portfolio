import { motion } from "framer-motion";
import FadeIn from "./FadeIn";
import { objective, education } from "../data";
import { HiAcademicCap } from "react-icons/hi";

export default function About() {
  return (
    <section id="About" className="relative py-24 px-6 overflow-hidden">

      {/* Ambient blobs */}
      <div className="absolute top-10 right-0 w-72 h-72 bg-[#06b6d4]/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-56 h-56 bg-[#22d3ee]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">

        {/* Heading slides in from left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-3xl font-bold text-[#e2e8f0] mb-2">About Me</h2>
          <motion.div
            className="h-1 bg-[#06b6d4] rounded mb-10"
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </motion.div>

        {/* Objective fades up word by word feel */}
        <motion.p
          className="text-[#94a3b8] leading-relaxed text-lg mb-12"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {objective}
        </motion.p>

        {/* Education heading */}
        <motion.h3
          className="flex items-center gap-2 text-xl font-semibold text-[#e2e8f0] mb-6"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <motion.span
            animate={{ rotate: [0, -10, 10, -5, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 3 }}
          >
            <HiAcademicCap className="text-[#06b6d4]" size={22} />
          </motion.span>
          Education
        </motion.h3>

        {/* Education cards slide in from alternating sides */}
        <div className="grid sm:grid-cols-2 gap-4">
          {education.map((e, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, boxShadow: "0 12px 40px rgba(6,182,212,0.2)" }}
              className="bg-[#111118] border border-[#0e3a4a] rounded-xl p-5 hover:border-[#06b6d4]/50 transition-colors cursor-default"
            >
              {/* Shimmer top bar */}
              <motion.div
                className="h-0.5 rounded-full mb-4 bg-gradient-to-r from-[#06b6d4] via-[#22d3ee] to-transparent"
                initial={{ scaleX: 0, originX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.12 + 0.2 }}
              />
              <p className="font-semibold text-[#e2e8f0]">{e.degree}</p>
              <p className="text-[#94a3b8] text-sm mt-1">{e.institution}</p>
              <div className="flex items-center justify-between mt-3">
                {e.year && <span className="text-xs text-[#06b6d4]">{e.year}</span>}
                <motion.span
                  whileHover={{ scale: 1.1 }}
                  className="text-xs font-semibold text-[#22d3ee] bg-[#06b6d4]/10 px-2 py-0.5 rounded"
                >
                  {e.score}
                </motion.span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
