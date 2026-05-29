import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Works from "./components/Works";
import About from "./components/About";
import Stats from "./components/Stats";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <div style={{ backgroundColor: "hsl(0 0% 4%)" }}>
          <Navbar />
          <Hero />
          <Works />
          <About />
          <Stats />
          <Certifications />
          <Contact />
        </div>
      )}
    </>
  );
}
