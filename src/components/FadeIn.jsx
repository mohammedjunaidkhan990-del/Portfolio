import { motion } from "framer-motion";

const variants = {
  up:    { hidden: { opacity: 0, y: 48 },        visible: { opacity: 1, y: 0 } },
  down:  { hidden: { opacity: 0, y: -48 },       visible: { opacity: 1, y: 0 } },
  left:  { hidden: { opacity: 0, x: -56 },       visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 56 },        visible: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.75 },  visible: { opacity: 1, scale: 1 } },
  fade:  { hidden: { opacity: 0 },               visible: { opacity: 1 } },
};

export default function FadeIn({ children, delay = 0, direction = "up", className = "" }) {
  const v = variants[direction];
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={v}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
