import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const LINKS = ["Home", "Work", "Resume"];

export default function Navbar({ onNav }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (link) => {
    setActive(link);
    if (link === "Home") window.scrollTo({ top: 0, behavior: "smooth" });
    else if (link === "Work") document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
    else if (link === "Resume") window.open("/Junaid_md_khan_FullStackDeveloper_Resume.pdf", "_blank");
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="inline-flex items-center rounded-full border px-2 py-2 backdrop-blur-md transition-shadow duration-300"
        style={{
          borderColor: "hsl(0 0% 100% / 0.1)",
          backgroundColor: "hsl(0 0% 8%)",
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.4)" : "none",
        }}
      >
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="relative w-9 h-9 rounded-full flex items-center justify-center cursor-pointer flex-shrink-0"
          onClick={() => handleNav("Home")}
        >
          <div className="absolute inset-0 rounded-full accent-gradient" />
          <div
            className="absolute inset-[2px] rounded-full flex items-center justify-center"
            style={{ backgroundColor: "hsl(0 0% 4%)" }}
          >
            <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontSize: 13, color: "hsl(0 0% 96%)" }}>
              JK
            </span>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="hidden sm:block w-px h-5 mx-2" style={{ backgroundColor: "hsl(0 0% 12%)" }} />

        {/* Nav links */}
        {LINKS.map((link) => (
          <button
            key={link}
            onClick={() => handleNav(link)}
            className="text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors"
            style={{
              color: active === link ? "hsl(0 0% 96%)" : "hsl(0 0% 53%)",
              backgroundColor: active === link ? "hsl(0 0% 12% / 0.5)" : "transparent",
            }}
            onMouseEnter={(e) => {
              if (active !== link) {
                e.currentTarget.style.color = "hsl(0 0% 96%)";
                e.currentTarget.style.backgroundColor = "hsl(0 0% 12% / 0.5)";
              }
            }}
            onMouseLeave={(e) => {
              if (active !== link) {
                e.currentTarget.style.color = "hsl(0 0% 53%)";
                e.currentTarget.style.backgroundColor = "transparent";
              }
            }}
          >
            {link}
          </button>
        ))}

        {/* Divider */}
        <div className="hidden sm:block w-px h-5 mx-2" style={{ backgroundColor: "hsl(0 0% 12%)" }} />

        {/* Say hi button */}
        <a
          href="mailto:Junaidkhan91020@gmail.com"
          className="relative text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all group"
          style={{ color: "hsl(0 0% 96%)" }}
        >
          <span
            className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 accent-gradient"
            style={{ zIndex: -1 }}
          />
          <span
            className="relative flex items-center gap-1 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 backdrop-blur-md"
            style={{ backgroundColor: "hsl(0 0% 8%)" }}
          >
            Say hi <span className="text-xs">↗</span>
          </span>
        </a>
      </motion.div>
    </div>
  );
}
