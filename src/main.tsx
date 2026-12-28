import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Navbar } from "./components/Layout";
import { Hero, About } from "./sections/Intro";
import { Experience } from "./sections/Experience";
import { Projects } from "./sections/Projects";
import { Interests } from "./sections/Interests";
import { Toolkit } from "./sections/Toolkit";
import { Resume } from "./sections/Resume";
import { Contact } from "./sections/Contact";
import "./styles/globals.css";

function App() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Interests />
        <Toolkit />
        <Resume />
        <Contact />
      </main>
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
