
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Workflow from "../components/Workflow";
import Projects from "../components/Projects";
import Qualifications from "../components/Qualifications";
import Services from "../components/Services";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      {/* Navigation */}
      <Navbar />

      <main>
        {/* 01 - Hero */}
        <Hero />

        {/* 02 - About */}
        <About />

        {/* 03 - Skills */}
        <Skills />

        {/* 04 - Workflow */}
        <Workflow />

        {/* 05 - Projects */}
        <Projects />

        {/* 06 - Journey */}
        <Qualifications />

        {/* 07 - Services */}
        <Services />

        {/* 08 - Contact */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
