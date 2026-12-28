import "@fontsource-variable/inter-tight";
import { StrictMode, Fragment } from "react";
import { createRoot } from "react-dom/client";
import { Hero, About } from "./Intro";
import { Projects } from "./Projects";
import { Section, Button, Navbar } from "./Layout";
import { Resume } from "./Resume";
import { jobs, toolkit } from "./content";
import { hobbies } from "./art/Hobbies";
import "./globals.css";

function Experience() {
  return (
    <Section id="experience" title="Where I’ve worked.">
      {jobs.map((job) => (
        <article
          key={job.company}
          className="grid gap-x-12 gap-y-2 border-t border-[#d2d2d7] py-9 wide:grid-cols-[1fr_1.5fr]"
        >
          <div>
            <h3 className="text-[clamp(28px,3.4vw,44px)] leading-[1.1] font-bold tracking-[-.03em]">
              {job.company}
            </h3>
            <small className="text-[15px] text-muted">
              {job.roles.map((role, i) => (
                <Fragment key={role}>
                  {i > 0 && <br />}
                  {role}
                </Fragment>
              ))}
            </small>
          </div>
          <p className="text-[19px]">{job.description}</p>
        </article>
      ))}
    </Section>
  );
}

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

function Toolkit() {
  return (
    <Section id="toolkit" title="My toolkit." className="bg-[#f5f5f7]">
      <dl className="grid gap-7">
        {toolkit.map(({ title, items }) => (
          <div key={title}>
            <dt className="text-muted">{title}</dt>
            <dd className="text-[clamp(24px,3.4vw,44px)] leading-tight font-bold tracking-[-.025em]">
              {items}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Contact() {
  return (
    <Section
      id="contact"
      title="Say hello."
      className="flex flex-col items-center justify-center bg-iris text-white"
    >
      <div className="flex gap-3 p-1.5">
        <Button href="https://www.linkedin.com/in/danielkulakouski">
          LinkedIn
        </Button>
        <Button href="https://github.com/danielkulakouski">GitHub</Button>
      </div>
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
