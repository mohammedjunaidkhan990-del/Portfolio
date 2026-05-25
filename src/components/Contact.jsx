import { motion } from "framer-motion";
import { personal } from "../data";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const contacts = [
  { icon: FaEnvelope, label: "Email",    value: personal.email,              href: `mailto:${personal.email}` },
  { icon: FaGithub,   label: "GitHub",   value: "mohammedjunaidkhan990-del", href: personal.github },
  { icon: FaLinkedin, label: "LinkedIn", value: "mohammed-junaid-khan",      href: personal.linkedin },
];

const floaters = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  size: Math.random() * 3 + 2,
  left: Math.random() * 100,
  top: Math.random() * 100,
  delay: Math.random() * 4,
  duration: Math.random() * 5 + 5,
}));

export default function Contact() {
  return (
    <section id="Contact" className="relative py-24 px-6 bg-[#111118] overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#06b6d4]/7 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#22d3ee]/5 rounded-full blur-3xl pointer-events-none" />

      {floaters.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-[#06b6d4] pointer-events-none"
          style={{ width: p.size, height: p.size, left: `${p.left}%`, top: `${p.top}%` }}
          animate={{ y: [-8, -60, -8], opacity: [0, 0.45, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-3xl font-bold text-[#e2e8f0] mb-2">Get In Touch</h2>
          <motion.div
            className="h-1 bg-[#06b6d4] rounded mb-4 mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          <motion.p
            className="text-[#94a3b8] mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            I'm currently open to new opportunities. Feel free to reach out!
          </motion.p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-4">
          {contacts.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={i}
                href={c.href}
                target={c.label !== "Email" ? "_blank" : undefined}
                rel="noreferrer"
                initial={{ opacity: 0, y: 50, scale: 0.85 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, boxShadow: "0 16px 48px rgba(6,182,212,0.25)" }}
                whileTap={{ scale: 0.96 }}
                className="flex flex-col items-center gap-3 bg-[#0a0a0f] border border-[#0e3a4a] rounded-xl p-6 hover:border-[#06b6d4]/60 hover:bg-[#06b6d4]/5 transition-colors"
              >
                <motion.div
                  whileHover={{ scale: 1.3, rotate: [0, -12, 12, 0] }}
                  transition={{ type: "spring", stiffness: 350, damping: 14 }}
                  className="w-12 h-12 rounded-full bg-[#06b6d4]/10 border border-[#06b6d4]/30 flex items-center justify-center text-[#06b6d4]"
                >
                  <Icon size={26} />
                </motion.div>
                <span className="text-xs text-[#94a3b8] uppercase tracking-wider">{c.label}</span>
                <span className="text-[#e2e8f0] text-sm font-medium break-all">{c.value}</span>
              </motion.a>
            );
          })}
        </div>

        <motion.p
          className="mt-16 text-[#94a3b8] text-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Designed & Built by{" "}
          <motion.span
            className="text-[#06b6d4] font-medium"
            animate={{ opacity: [1, 0.6, 1] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            Mohammed Junaid Khan
          </motion.span>
        </motion.p>
      </div>
    </section>
  );
}
