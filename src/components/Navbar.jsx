import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";

const links = ["Hero", "About", "Experience", "Skills", "Projects", "Certifications", "Contact"];

export default function Navbar() {
  const [active, setActive] = useState("Hero");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const navRef = useRef(null);
  const btnRefs = useRef({});

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = links.map((l) => document.getElementById(l));
      const current = sections.findLast((s) => s && s.getBoundingClientRect().top <= 100);
      if (current) setActive(current.id);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Update sliding indicator position
  useEffect(() => {
    const btn = btnRefs.current[active];
    const nav = navRef.current;
    if (btn && nav) {
      const btnRect = btn.getBoundingClientRect();
      const navRect = nav.getBoundingClientRect();
      setIndicatorStyle({ left: btnRect.left - navRect.left, width: btnRect.width });
    }
  }, [active]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0a0a0f]/90 backdrop-blur-md border-b border-[#2a2a3e]" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <motion.span
          whileHover={{ scale: 1.1 }}
          className="text-[#06b6d4] font-bold text-lg tracking-wide cursor-pointer select-none"
          onClick={() => scrollTo("Hero")}
        >
          JK.
        </motion.span>

        {/* Desktop with sliding indicator */}
        <div ref={navRef} className="hidden md:flex relative items-center gap-1">
          {/* Sliding pill */}
          <motion.div
            className="absolute h-8 bg-[#06b6d4]/12 rounded-md"
            animate={{ left: indicatorStyle.left, width: indicatorStyle.width }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
          {links.map((l) => (
            <button
              key={l}
              ref={(el) => (btnRefs.current[l] = el)}
              onClick={() => scrollTo(l)}
              className={`relative px-3 py-1.5 rounded-md text-sm font-medium transition-colors z-10 ${
                active === l ? "text-[#06b6d4]" : "text-[#94a3b8] hover:text-[#e2e8f0]"
              }`}
            >
              {l}
              {active === l && (
                <motion.div
                  layoutId="activeUnderline"
                  className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#06b6d4] rounded-full"
                />
              )}
            </button>
          ))}
        </div>

        {/* Mobile toggle */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="md:hidden text-[#94a3b8]"
          onClick={() => setOpen(!open)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "x" : "menu"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {open ? <HiX size={22} /> : <HiMenu size={22} />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#111118] border-b border-[#2a2a3e] px-6 pb-4 flex flex-col gap-1 overflow-hidden"
          >
            {links.map((l, i) => (
              <motion.li
                key={l}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <button
                  onClick={() => scrollTo(l)}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    active === l ? "text-[#06b6d4] bg-[#06b6d4]/10" : "text-[#94a3b8]"
                  }`}
                >
                  {l}
                </button>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
