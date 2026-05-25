import { motion } from "framer-motion";
import FadeIn from "./FadeIn";
import { skills } from "../data";

const badgeContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055 } },
};
const badgeItem = {
  hidden: { opacity: 0, scale: 0.6, y: 10 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 320, damping: 18 } },
};

export default function Skills() {
  return (
    <section id="Skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn direction="left">
          <h2 className="text-3xl font-bold text-[#e2e8f0] mb-2">Skills</h2>
          <div className="w-12 h-1 bg-[#06b6d4] rounded mb-10" />
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group, i) => (
            <FadeIn key={group.category} direction="scale" delay={i * 0.07}>
              <motion.div
                whileHover={{ y: -5, boxShadow: "0 12px 40px rgba(6,182,212,0.18)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-[#111118] border border-[#0e3a4a] rounded-xl p-5 h-full hover:border-[#06b6d4]/50 transition-colors"
              >
                <h3 className="text-[#06b6d4] font-semibold text-sm uppercase tracking-wider mb-4">
                  {group.category}
                </h3>
                <motion.div
                  className="flex flex-wrap gap-2"
                  variants={badgeContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.2 }}
                >
                  {group.items.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={badgeItem}
                      whileHover={{ scale: 1.12, color: "#22d3ee" }}
                      className="px-3 py-1 bg-[#071e26] border border-[#0e3a4a] text-[#e2e8f0] text-xs rounded-full hover:border-[#06b6d4]/60 transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
