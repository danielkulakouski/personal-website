import { useEffect, useRef } from "react";
import { hobbies } from "../art/Hobbies";
import { Section } from "../components/Layout";

export function Interests() {
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = grid.current!;
    const observer = new IntersectionObserver(
      ([entry]) => {
        element.toggleAttribute("data-offscreen", !entry.isIntersecting);
      },
      { rootMargin: "100px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <Section id="interests" title="Off the clock.">
      <div
        ref={grid}
        className="grid grid-cols-2 gap-2.5 wide:grid-cols-3 wide:gap-4"
      >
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
