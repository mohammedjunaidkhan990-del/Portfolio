import { motion } from "framer-motion";
import { skills, experience, objective } from "../data";

const inView = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24" style={{ backgroundColor: "hsl(0 0% 4%)" }}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">

        {/* Header */}
        <motion.div variants={inView} initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} className="mb-14">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-px" style={{ backgroundColor: "hsl(0 0% 12%)" }} />
            <span className="text-xs uppercase tracking-[0.3em]" style={{ color: "hsl(0 0% 53%)" }}>About</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight mb-6" style={{ color: "hsl(0 0% 96%)" }}>
            Who I{" "}
            <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}>am</em>
          </h2>
          <p className="text-sm md:text-base max-w-2xl leading-relaxed" style={{ color: "hsl(0 0% 53%)" }}>
            {objective}
          </p>
        </motion.div>

        {/* Two columns */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">

          {/* Experience */}
          <motion.div variants={inView} initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-80px" }}>
            <p className="text-xs uppercase tracking-[0.3em] mb-5" style={{ color: "hsl(0 0% 53%)" }}>Experience</p>
            <div className="space-y-3">
              {experience.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="flex items-center gap-4 p-4 rounded-[40px] border transition-colors duration-300"
                  style={{ backgroundColor: "hsl(0 0% 8% / 0.3)", borderColor: "hsl(0 0% 12%)" }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "hsl(0 0% 8%)"}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "hsl(0 0% 8% / 0.3)"}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium"
                    style={{ backgroundColor: "hsl(0 0% 12%)", color: "hsl(0 0% 96%)" }}
                  >
                    {exp.company.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: "hsl(0 0% 96%)" }}>{exp.company}</p>
                    <p className="text-xs truncate" style={{ color: "hsl(0 0% 53%)" }}>{exp.role}</p>
                  </div>
                  <span className="text-xs flex-shrink-0" style={{ color: "hsl(0 0% 53%)" }}>{exp.period}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div variants={inView} initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-80px" }} transition={{ delay: 0.15 }}>
            <p className="text-xs uppercase tracking-[0.3em] mb-5" style={{ color: "hsl(0 0% 53%)" }}>Skills</p>
            <div className="space-y-4">
              {skills.map((group, i) => (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: i * 0.07, duration: 0.5 }}
                >
                  <p className="text-[10px] uppercase tracking-[0.2em] mb-2" style={{ color: "hsl(0 0% 53%)" }}>{group.category}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-3 py-1 rounded-full border transition-colors duration-200 cursor-default"
                        style={{ borderColor: "hsl(0 0% 12%)", color: "hsl(0 0% 96%)", backgroundColor: "hsl(0 0% 8%)" }}
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#89AACC"; e.currentTarget.style.color = "#89AACC"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = "hsl(0 0% 12%)"; e.currentTarget.style.color = "hsl(0 0% 96%)"; }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
