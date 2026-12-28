import { useLayoutEffect, useRef } from "react";
import { Package, Waves, Snowflake, HardHat, Plus } from "lucide-react";
import { jobs } from "./content";
import { Section } from "./Layout";
import amazon from "./art/brand00.png?inline";
import behaviour from "./art/brand10.png?inline";
import coop from "./art/brand20.png?inline";
import waterloo from "./art/brand31.png?inline";

const logos = {
  Amazon: amazon,
  "Amazon (Intern)": amazon,
  "Behaviour Interactive": behaviour,
  "The Co-operators": coop,
  "University of Waterloo": waterloo,
};
const early = [
  [Package, "Warehouse Material Handler", "Progistix"],
  [Waves, "Swimming Instructor", "City of Vaughan"],
  [Snowflake, "Skating Rink Supervisor", "City of Vaughan"],
  [HardHat, "Project Safety Coordinator", "Danval Construction"],
] as const;

export function Experience() {
  const timeline = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const list = timeline.current!;
    const points = Array.from(
      list.querySelectorAll<HTMLElement>("[data-point]"),
    );
    function update() {
      const top = list.getBoundingClientRect().top;
      const edge = innerHeight * 0.65;
      const y = Math.min(
        points[points.length - 1].offsetTop,
        Math.max(0, edge - top),
      );
      list.style.setProperty("--progress", y + "px");
      for (const point of points)
        point.toggleAttribute(
          "data-reached",
          point.offsetTop <= edge - top + 1,
        );
    }
    const observer = new ResizeObserver(update);
    observer.observe(list);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <Section id="experience" title="Where I’ve worked.">
      <div className="relative" ref={timeline}>
        <div className="absolute left-[5px] top-0 h-[var(--progress)] w-0.5 bg-iris motion-reduce:hidden" />
        {jobs.map(({ company, roles, description }) => (
          <article
            data-point
            key={company}
            className="job group ml-3 pl-4 pb-12 wide:pl-8"
          >
            <div className="flex items-center gap-3">
              <img
                alt=""
                src={logos[company]}
                className="size-9 object-contain mix-blend-multiply grayscale transition duration-300 group-hover:scale-110 group-hover:grayscale-0 [@media(hover:none)]:group-data-reached:grayscale-0"
              />
              <h3 className="text-[clamp(26px,3vw,42px)] font-bold leading-tight tracking-tight">
                {company}
              </h3>
            </div>
            {roles.map((role) => (
              <div
                key={role.title}
                className="mt-2 flex flex-wrap items-baseline justify-between gap-x-6 font-medium text-lg"
              >
                <span>{role.title}</span>
                <span className="dates text-base tabular-nums">
                  {role.dates}
                </span>
              </div>
            ))}
            <p className="mt-4 max-w-[68ch] text-[clamp(17px,1.55vw,20px)]">
              {description}
            </p>
          </article>
        ))}
        <details data-point className="job group ml-3 pl-4 wide:pl-8">
          <summary className="flex cursor-pointer items-center gap-3 text-[clamp(23px,3vw,42px)] font-bold tracking-tight">
            <Plus className="shrink-0 transition-transform group-open:rotate-45" />
            Before software
            <span className="dates ml-auto text-base font-medium tracking-normal">
              2017 – 2019
            </span>
          </summary>
          <div className="mt-6 grid gap-5 wide:grid-cols-2">
            {early.map(([Icon, role, company]) => (
              <div key={role} className="flex items-center gap-4">
                <Icon className="text-iris" size={32} />
                <div>
                  <strong>{role}</strong>
                  <p>{company}</p>
                </div>
              </div>
            ))}
          </div>
        </details>
      </div>
    </Section>
  );
}
