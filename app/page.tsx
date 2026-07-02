import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import VerseBreak from "@/components/VerseBreak";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <VerseBreak />
        <About />
        <VerseBreak />
        <Skills />
        <VerseBreak />
        <Projects />
        <Education />
        <VerseBreak />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
