<<<<<<< HEAD

=======
>>>>>>> a6807da2d762f4812f16735ba0521acc9e0070a0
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
<<<<<<< HEAD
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

=======
        className="snap-container hide-scrollbar"
      >
        <section id="home" className="snap-section">
          <Hero scrollContainerRef={scrollContainerRef} />
        </section>

        <section id="about" className="snap-section">
          <About />
        </section>

        <section id="skills" className="snap-section">
          <Skills />
        </section>

        <section id="projects" className="snap-section">
          <Projects />
        </section>

        <section id="contact" className="snap-section">
          <Contact />
        </section>

        {/* Footer */}
>>>>>>> a6807da2d762f4812f16735ba0521acc9e0070a0
        <Footer />
      </main>
    </>
  );
}
