import About from "../components/about";
import Ambient from "../components/ambient";
import Contact from "../components/contact";
import Experience from "../components/experience";
import Footer from "../components/footer";
import Hero from "../components/hero";
import Nav from "../components/nav";
import Projects from "../components/projects";
import Reveals from "../components/reveal";
import Skills from "../components/skills";

export default function Home() {
  return (
    <>
      <Ambient />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <Reveals />
    </>
  );
}
