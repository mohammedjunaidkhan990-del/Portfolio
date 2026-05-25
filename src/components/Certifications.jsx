import { motion } from "framer-motion";
import { certifications } from "../data";
import { HiBadgeCheck, HiExternalLink } from "react-icons/hi";

export default function Certifications() {
  return (
    <section id="Certifications" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute top-0 left-1/3 w-80 h-80 bg-[#06b6d4]/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-[#22d3ee]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-3xl font-bold text-[#e2e8f0] mb-2">Certifications</h2>
          <motion.div
            className="h-1 bg-[#06b6d4] rounded mb-10"
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -7, boxShadow: "0 16px 48px rgba(6,182,212,0.22)" }}
              className="flex flex-col bg-[#111118] border border-[#0e3a4a] rounded-xl p-5 hover:border-[#06b6d4]/60 transition-colors h-full cursor-default"
            >
              <motion.div
                className="h-0.5 rounded-full mb-4 bg-gradient-to-r from-[#06b6d4] via-[#67e8f9] to-transparent"
                initial={{ scaleX: 0, originX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.7, delay: i * 0.1 + 0.25 }}
              />

              <div className="flex items-start gap-3 mb-4 flex-1">
                <motion.div
                  initial={{ rotate: -20, scale: 0 }}
                  whileInView={{ rotate: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 12, delay: i * 0.1 + 0.15 }}
                  whileHover={{ rotate: [0, -15, 15, 0], scale: 1.2 }}
                >
                  <HiBadgeCheck className="text-[#06b6d4]" size={24} />
                </motion.div>
                <div>
                  <p className="font-semibold text-[#e2e8f0] leading-snug">{cert.title}</p>
                  <p className="text-sm text-[#94a3b8] mt-1">{cert.issuer}</p>
                </div>
              </div>

              <motion.a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(6,182,212,0.12)" }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center justify-center gap-1.5 px-3 py-1.5 border border-[#06b6d4]/40 text-[#06b6d4] rounded-lg text-xs font-medium transition-colors"
              >
                <HiExternalLink size={13} /> View Certificate
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
