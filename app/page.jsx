import About from "../components/About";
import AiWorkflow from "../components/AiWorkflow";
import Contacts from "../components/Contacts";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import Skills from "../components/Skills";

export default function Home() {
  return (
    <main id="top">
      <nav className="site-nav" aria-label="Portfolio">
        <a className="site-name" href="#top">
          Assel.
        </a>
        <ul>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#ai-workflow">AI Workflow</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>
      <Hero />
      <About />
      <Projects />
      <AiWorkflow />
      <Skills />
      <Contacts />
    </main>
  );
}
