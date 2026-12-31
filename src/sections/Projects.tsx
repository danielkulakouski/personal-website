import { ArrowRight } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { Heading, Button } from "../components/Layout";
import { projects } from "../data/projects";
import { scenes } from "../art/Scenes";

const slide =
  "relative isolate flex w-screen min-[960px]:w-[50vw] min-[1500px]:w-[33.333333vw] flex-col justify-center gap-3.5 overflow-hidden px-[clamp(24px,4vw,66px)] pt-[74px] pb-9 text-white wide:gap-4 [@media(max-height:790px)]:gap-2.5 [@media(max-height:790px)]:pt-[70px]";
const subtitle =
  "mb-1.5 border-t border-white/35 pt-2.5 text-sm font-bold opacity-65";

function Project({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  return (
    <article className={slide} style={{ background: project.color }}>
      <svg
        className="absolute inset-0 -z-10 size-full opacity-[.42]"
        viewBox="0 0 400 700"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {scenes[project.id]}
      </svg>
      <span className="text-[clamp(70px,10vh,112px)] leading-[.8] font-extrabold text-white/40 [@media(max-height:790px)]:hidden">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="text-[clamp(32px,3.4vw,52px)] leading-none font-bold tracking-[-.04em]">
        {project.name}
      </h3>
      <div>
        <h4 className={subtitle}>About</h4>
        <p className="max-w-[34ch] text-[clamp(16px,1.4vw,19px)]">
          {project.description}
        </p>
      </div>
      <div>
        <h4 className={subtitle}>{project.category}</h4>
        <ul className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/45 px-3.5 py-1 text-[15px]"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
      {"href" in project && (
        <div
          className={
            "demo" in project
              ? "flex flex-wrap gap-2 [&>a]:px-4 sm:[&>a]:px-6"
              : "flex flex-wrap gap-3"
          }
        >
          <Button href={project.href}>{project.label}</Button>
          {"demo" in project && <Button href={project.demo}>Demo</Button>}
          {"repository" in project && (
            <Button href={project.repository}>GitHub</Button>
          )}
        </div>
      )}
    </article>
  );
}

export function Projects() {
  const section = useRef<HTMLElement>(null),
    track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const panel = section.current!,
      row = track.current!;
    if (reduced) return;
    // Touch momentum can make a view timeline briefly replay an older position.
    const native =
      navigator.maxTouchPoints === 0 &&
      CSS.supports("animation-timeline: --projects") &&
      CSS.supports("animation-range: contain");
    panel.toggleAttribute("data-scroll-animation", native);
    let travel = 0;
    let lastX = -1;
    let lastTime = -Infinity;
    let width = 0;
    let direction = 0;
    function sync() {
      const x = Math.min(
        travel,
        Math.max(0, -panel.getBoundingClientRect().top),
      );
      if (x === lastX) return;
      // Follow the first movement and direction changes immediately. Only
      // interpolate repeated, widely spaced samples during a continuous swipe.
      const now = performance.now();
      const interval = now - lastTime;
      const delta = x - lastX;
      const continuing = direction === Math.sign(delta) && interval < 150;
      const smooth =
        continuing && interval >= 24 && Math.abs(delta) < width / 2;
      const duration = smooth ? Math.min(90, Math.round(interval)) : 0;
      row.style.transitionDuration = duration + "ms";
      direction = Math.sign(delta);
      lastTime = now;
      lastX = x;
      row.style.transform = `translate3d(${-x}px, 0, 0)`;
    }
    const measure = () => {
      width = panel.clientWidth;
      travel = Math.max(0, row.scrollWidth - width);
      panel.style.height = "calc(100lvh + " + travel + "px)";
      if (native) row.style.setProperty("--travel", -travel + "px");
      else sync();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    observer.observe(panel);
    measure();
    if (!native) window.addEventListener("scroll", sync, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      panel.removeAttribute("data-scroll-animation");
      panel.style.height = "";
      row.style.transitionDuration = "";
      row.style.transform = "";
      row.style.removeProperty("--travel");
    };
  }, [reduced]);
  function start() {
    const first = track.current!.querySelector("article")!;
    if (reduced || matchMedia("(max-height:620px)").matches) {
      first.scrollIntoView();
      return;
    }
    window.scrollBy({
      top: section.current!.getBoundingClientRect().top + first.offsetLeft,
      behavior: "smooth",
    });
  }
  return (
    <section ref={section} id="work" className="relative bg-black">
      <div className="top-0 overflow-clip motion-safe:sticky motion-safe:h-lvh">
        <div
          ref={track}
          className="project-track motion-safe:flex motion-safe:h-full motion-safe:w-max motion-reduce:[&>*]:w-full"
        >
          <div className={slide}>
            <Heading>Selected projects.</Heading>
            <button
              onClick={start}
              className="group flex cursor-pointer items-center gap-5 self-start text-lg font-medium"
            >
              Scroll to explore{" "}
              <ArrowRight
                size={48}
                strokeWidth={1.4}
                className="motion-safe:transition-transform motion-safe:group-hover:translate-x-3 motion-reduce:rotate-90 [@media(max-height:620px)]:rotate-90"
              />
            </button>
          </div>
          {projects.map((project, index) => (
            <Project key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
