import { Experience } from "./Experience";
import { Toolkit } from "./Toolkit";
import { Copy, Check } from "lucide-react";
import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { Hero, About } from "./Intro";
import { Projects } from "./Projects";
import { Section, Button, Navbar } from "./Layout";
import { Resume } from "./Resume";
import { email } from "./content";
import { hobbies } from "./art/Hobbies";
import "./globals.css";

function Interests() {
  return (
    <Section id="interests" title="Off the clock.">
      <div className="grid grid-cols-2 gap-2.5 wide:grid-cols-3 wide:gap-4">
        {hobbies.map(({ color, title, art }) => (
          <figure
            key={title}
            style={{ background: color }}
            className="rounded-[22px] p-3.5 text-[clamp(17px,2.2vw,28px)] font-bold leading-[1.15] text-white wide:rounded-[28px] wide:p-[22px] [&_svg]:mb-4 [&_svg]:w-full [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-[1.8] [&_svg]:[stroke-linecap:round] [&_svg]:[stroke-linejoin:round]"
          >
            {art}
            <figcaption>{title}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const [status, setStatus] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied!");
    } catch {
      setStatus("Select the address to copy it manually.");
    }
    window.setTimeout(() => setStatus(""), 3000);
  }
  return (
    <Section
      id="contact"
      title="Say hello."
      className="flex flex-col items-center justify-center bg-iris text-white"
    >
      <div className="flex items-center gap-1">
        <a
          className="select-all text-[clamp(16px,4.7vw,46px)] font-medium tracking-tight hover:underline"
          href={"mailto:" + email}
        >
          {email}
        </a>
        <button
          type="button"
          aria-label="Copy email address"
          title="Copy email address"
          onClick={copyEmail}
          className="cursor-pointer rounded-full p-3 hover:bg-white/20"
        >
          {status === "Copied!" ? <Check /> : <Copy />}
        </button>
      </div>
      <span role="status" className="h-10">
        {status}
      </span>
      <div className="flex gap-3 p-1.5">
        <Button href="https://www.linkedin.com/in/danielkulakouski">
          LinkedIn
        </Button>
        <Button href="https://github.com/danielkulakouski">GitHub</Button>
      </div>
      <p className="mt-16 text-sm text-white/85">
        Designed and built by Daniel Kulakouski.
      </p>
    </Section>
  );
}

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
