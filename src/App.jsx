import { useRef } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const scrollContainerRef = useRef(null);

  return (
    <>
      <Navbar />

      <main
        ref={scrollContainerRef}
        className="hide-scrollbar"
      >
        <section id="home">
          <Hero scrollContainerRef={scrollContainerRef} />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="skills">
          <Skills />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="contact">
          <Contact />
        </section>



 



        <Footer />
      </main>
    </>
  );
}
