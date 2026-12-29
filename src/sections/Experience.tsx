import "../styles/experience.css";
import { useLayoutEffect, useRef } from "react";
import { Plus } from "lucide-react";
import { jobs, early } from "../data/experience";
import { Section } from "../components/Layout";
export function Experience() {
  const timeline = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const list = timeline.current!;
    const points = Array.from(
      list.querySelectorAll<HTMLElement>("[data-point]"),
    );
    const headings = points.map((point) =>
      point.querySelector<HTMLElement>("[data-heading]")!,
    );
    let centers: number[] = [];
    let complete = false;
    function update() {
      const edge = innerHeight * 0.65 - list.getBoundingClientRect().top;
      const progress = Math.max(
        0,
        Math.min(edge, centers[centers.length - 1]) - centers[0],
      );
      const atEnd = edge >= centers[centers.length - 1];
      if (complete && atEnd) return;
      complete = atEnd;
      list.style.setProperty("--progress", progress + "px");
      points.forEach((point, i) =>
        point.toggleAttribute("data-reached", centers[i] <= edge + 1),
      );
    }
    function measure() {
      const top = list.getBoundingClientRect().top;
      centers = headings.map((heading) => {
        const rect = heading.getBoundingClientRect();
        return rect.top + rect.height / 2 - top;
      });
      const offsets = points.map((point, i) => centers[i] - point.offsetTop);
      points.forEach((point, i) =>
        point.style.setProperty("--dot", offsets[i] + "px"),
      );
      list.style.setProperty("--start", centers[0] + "px");
      list.style.setProperty(
        "--length",
        centers[centers.length - 1] - centers[0] + "px",
      );
      complete = false;
      update();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    headings.forEach((heading) => observer.observe(heading));
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, []);
  return (
    <Section id="experience" title="Where I’ve worked." className="experience">
      <div className="relative" ref={timeline}>
        <div className="absolute left-[5px] top-[var(--start)] h-[var(--length)] w-0.5 bg-[#b3a3d4]">
          <div className="h-[var(--progress)] bg-iris motion-reduce:hidden" />
        </div>
        {jobs.map(({ company, logo, roles, description }) => (
          <article
            data-point
            key={company}
            className="job group ml-3 pl-4 pb-12 wide:pl-8"
          >
            <div className="flex items-center gap-3">
              <img
                alt=""
                src={logo}
                className="size-9 object-contain grayscale transition duration-300 group-hover:scale-110 group-hover:grayscale-0 [@media(hover:none)]:group-data-reached:grayscale-0"
              />
              <h3
                data-heading
                className="text-[clamp(26px,3vw,42px)] font-bold leading-tight tracking-tight"
              >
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
            <span data-heading>Before software</span>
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
