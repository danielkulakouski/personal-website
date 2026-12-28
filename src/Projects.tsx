import { useLayoutEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { Heading, Button } from "./Layout";
import { projects } from "./content";
import { scenes } from "./art/Scenes";

const slide =
  "relative isolate flex w-[min(100vw,760px)] flex-col justify-center gap-3.5 overflow-hidden px-[7vw] pt-[90px] pb-[100px] text-white wide:gap-[22px] [@media(max-height:700px)]:gap-2.5 [@media(max-height:700px)]:pt-[70px]";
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
      <span className="text-[clamp(80px,14vw,150px)] leading-[.8] font-extrabold text-white/40 [@media(max-height:700px)]:hidden">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="text-[clamp(36px,6vw,68px)] leading-none font-bold tracking-[-.04em]">
        {project.name}
      </h3>
      <div>
        <h4 className={subtitle}>About</h4>
        <p className="max-w-[34ch] text-[clamp(16px,2vw,21px)]">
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
        <div>
          <Button href={project.href}>{project.label}</Button>
        </div>
      )}
    </article>
  );
}

export function Projects() {
  const section = useRef<HTMLElement>(null),
    track = useRef<HTMLDivElement>(null);
  const distance = useMotionValue(0);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const x = useTransform(() => -scrollYProgress.get() * distance.get());
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const panel = section.current!,
      row = track.current!;
    if (reduced) return;
    const measure = () => {
      const travel = Math.max(0, row.scrollWidth - panel.clientWidth);
      distance.set(travel);
      panel.style.height = "calc(100lvh + " + travel + "px)";
    };
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    observer.observe(panel);
    measure();
    return () => {
      observer.disconnect();
      panel.style.height = "";
    };
  }, [distance, reduced]);
  return (
    <section ref={section} id="work" className="relative bg-black">
      <div className="top-0 overflow-clip motion-safe:sticky motion-safe:h-lvh">
        <motion.div
          ref={track}
          style={{ x: reduced ? 0 : x }}
          className="motion-safe:flex motion-safe:h-full motion-safe:w-max motion-reduce:[&>*]:w-full"
        >
          <div className={slide}>
            <Heading>Selected projects.</Heading>
          </div>
          {projects.map((project, index) => (
            <Project key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
