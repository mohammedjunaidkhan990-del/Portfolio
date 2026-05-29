import { motion } from "framer-motion";

const stats = [
  { value: "1+", label: "Years Experience", sub: "Full-time & internship" },
  { value: "3+", label: "Projects Shipped", sub: "Production-grade apps" },
  { value: "8+", label: "Microservices Built", sub: "Across distributed systems" },
];

const inView = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function Stats() {
  return (
    <section className="py-16 md:py-24" style={{ backgroundColor: "hsl(0 0% 4%)" }}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div
          className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x rounded-3xl overflow-hidden border"
          style={{ borderColor: "hsl(0 0% 12%)", divideColor: "hsl(0 0% 12%)" }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={i}
              variants={inView} initial="hidden" whileInView="visible"
              viewport={{ once: false, margin: "-80px" }}
              transition={{ delay: i * 0.12 }}
              className="p-8 md:p-12 flex flex-col gap-2"
              style={{ backgroundColor: "hsl(0 0% 8%)" }}
            >
              <span
                className="text-5xl md:text-6xl lg:text-7xl"
                style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: "hsl(0 0% 96%)" }}
              >
                {s.value}
              </span>
              <span className="text-sm font-medium" style={{ color: "hsl(0 0% 96%)" }}>{s.label}</span>
              <span className="text-xs" style={{ color: "hsl(0 0% 53%)" }}>{s.sub}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
