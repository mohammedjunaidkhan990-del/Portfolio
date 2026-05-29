import { motion } from "framer-motion";
import { certifications } from "../data";

const inView = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-16 md:py-24" style={{ backgroundColor: "hsl(0 0% 4%)" }}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">

        <motion.div variants={inView} initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-px" style={{ backgroundColor: "hsl(0 0% 12%)" }} />
            <span className="text-xs uppercase tracking-[0.3em]" style={{ color: "hsl(0 0% 53%)" }}>Credentials</span>
          </div>
          <h2 className="text-4xl md:text-5xl leading-tight" style={{ color: "hsl(0 0% 96%)" }}>
            Recent{" "}
            <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}>certifications</em>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {certifications.map((cert, i) => (
            <motion.a
              key={i}
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ x: 4 }}
              className="flex items-center gap-6 p-4 rounded-[40px] sm:rounded-full border transition-colors duration-300 group"
              style={{ backgroundColor: "hsl(0 0% 8% / 0.3)", borderColor: "hsl(0 0% 12%)" }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "hsl(0 0% 8%)"}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "hsl(0 0% 8% / 0.3)"}
            >
              {/* Number */}
              <span
                className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0"
                style={{ backgroundColor: "hsl(0 0% 12%)", color: "hsl(0 0% 53%)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Title */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium" style={{ color: "hsl(0 0% 96%)" }}>{cert.title}</p>
                <p className="text-xs" style={{ color: "hsl(0 0% 53%)" }}>{cert.issuer}</p>
              </div>

              {/* Arrow */}
              <span
                className="w-8 h-8 rounded-full border flex items-center justify-center text-xs flex-shrink-0 transition-all duration-300 group-hover:border-[#89AACC] group-hover:text-[#89AACC]"
                style={{ borderColor: "hsl(0 0% 12%)", color: "hsl(0 0% 53%)" }}
              >
                ↗
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
