import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiArrowDown, HiDownload } from "react-icons/hi";
import { personal } from "../data";
import profileImg from "../assets/Profile.jpg";

const RESUME = "/Junaid_md_khan_FullStackDeveloper_Resume.pdf";

const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: Math.random() * 4 + 2,
  left: Math.random() * 100,
  delay: Math.random() * 6,
  duration: Math.random() * 6 + 6,
  top: Math.random() * 100,
}));

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section id="Hero" className="relative min-h-screen flex items-center pt-16 px-6 overflow-hidden">

      {/* Ambient background blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#06b6d4]/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#22d3ee]/6 rounded-full blur-3xl pointer-events-none" />

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-[#06b6d4] pointer-events-none"
          style={{ width: p.size, height: p.size, left: `${p.left}%`, top: `${p.top}%` }}
          animate={{ y: [-10, -80, -10], opacity: [0, 0.5, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="max-w-6xl mx-auto w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12 py-20">

        {/* Text — staggered children */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-1 text-center md:text-left"
        >
          <motion.p variants={itemVariants} className="text-[#06b6d4] font-medium mb-2 tracking-widest text-sm uppercase">
            Hello, I'm
          </motion.p>

          <motion.h1 variants={itemVariants} className="gradient-text text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-3 cursor-blink">
            {personal.name}
          </motion.h1>

          <motion.h2 variants={itemVariants} className="text-xl sm:text-2xl font-semibold text-[#22d3ee] mb-5">
            {personal.title}
          </motion.h2>

          <motion.p variants={itemVariants} className="text-[#94a3b8] max-w-lg mx-auto md:mx-0 leading-relaxed mb-8">
            {personal.bio}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-3 justify-center md:justify-start">
            {[
              {
                href: personal.github, icon: <FaGithub size={18} />, label: "GitHub",
                cls: "bg-[#06b6d4] hover:bg-[#22d3ee] text-white",
              },
              {
                href: personal.linkedin, icon: <FaLinkedin size={18} />, label: "LinkedIn",
                cls: "border border-[#06b6d4] text-[#06b6d4] hover:bg-[#06b6d4]/10",
              },
              {
                href: RESUME, icon: <HiDownload size={18} />, label: "Resume",
                cls: "border border-[#94a3b8]/40 text-[#94a3b8] hover:border-[#e2e8f0] hover:text-[#e2e8f0]",
                download: "Junaid_md_khan_FullStackDeveloper_Resume.pdf",
              },
            ].map(({ href, icon, label, cls, download }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                download={download}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-colors ${cls}`}
              >
                {icon} {label}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Photo with pulse rings */}
        <motion.div
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          className="flex-shrink-0"
        >
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72">
            {/* Pulse rings */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-[#06b6d4]/40"
              animate={{ scale: [1, 1.18], opacity: [0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-[#06b6d4]/25"
              animate={{ scale: [1, 1.32], opacity: [0.4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
            />
            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#06b6d4] to-[#22d3ee] blur-2xl opacity-25" />
            {/* Rotating border */}
            <motion.div
              className="absolute inset-[-3px] rounded-full"
              style={{
                background: "conic-gradient(from 0deg, #06b6d4, #22d3ee, #67e8f9, transparent, transparent, #06b6d4)",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            />
            <img
              src={profileImg}
              alt={personal.name}
              className="absolute inset-[3px] w-[calc(100%-6px)] h-[calc(100%-6px)] rounded-full object-cover shadow-2xl"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#06b6d4] opacity-60"
      >
        <HiArrowDown size={22} />
      </motion.div>
    </section>
  );
}
