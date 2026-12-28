import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PropsWithChildren,
} from "react";
import { patterns } from "./art/Patterns";

const links = {
  experience: "Experience",
  work: "Projects",
  resume: "Resume",
  contact: "Contact",
};

export function Navbar() {
  const [logo, setLogo] = useState("/dk.png");
  useLayoutEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function loadLogo() {
      if (!media.matches)
        void import("./DK-small.webp?inline").then(({ default: url }) =>
          setLogo(url),
        );
    }
    loadLogo();
    media.addEventListener("change", loadLogo);
    return () => media.removeEventListener("change", loadLogo);
  }, []);
  const [open, setOpen] = useState(false);
  return (
    <nav
      className="fixed inset-x-0 top-0 z-10 flex items-center justify-between bg-black px-[4vw] py-2.5 text-sm font-medium text-white"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <a
        href="#top"
        onClick={() => setOpen(false)}
        className="flex items-center gap-2 font-bold max-wide:text-[13px]"
      >
        <picture>
          <source media="(prefers-reduced-motion: reduce)" srcSet="/dk.png" />
          <img src={logo} alt="" className="h-[34px] w-[60px] object-contain" />
        </picture>
        Daniel Kulakouski
      </a>
      <button
        className="px-1.5 py-1 text-2xl leading-none wide:hidden"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="links"
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>
      <div
        id="links"
        className={`wide:flex wide:gap-[18px] max-wide:absolute max-wide:inset-x-0 max-wide:top-full max-wide:bg-black max-wide:px-[4vw] max-wide:pb-3.5 max-wide:text-lg ${open ? "" : "max-wide:hidden"}`}
      >
        {Object.entries(links).map(([id, label]) => (
          <a
            key={id}
            href={"#" + id}
            onClick={() => setOpen(false)}
            className="block max-wide:py-3"
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function Heading({
  children,
  large = false,
}: PropsWithChildren<{ large?: boolean }>) {
  return (
    <h2
      className={`mb-12 font-bold leading-none tracking-[-.04em] ${large ? "text-[clamp(52px,11vw,160px)]" : "text-[clamp(40px,7vw,92px)]"}`}
    >
      {children}
    </h2>
  );
}

export function Button({
  href,
  children,
}: PropsWithChildren<{ href: string }>) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="inline-block rounded-full bg-white px-[30px] py-3.5 font-bold text-ink"
    >
      {children}
    </a>
  );
}

type SectionId = keyof typeof patterns | "contact";
function Pattern({ id }: { id: keyof typeof patterns }) {
  const { width, height, art } = patterns[id];
  return (
    <svg
      aria-hidden="true"
      className="pattern"
      style={{ "--w": width + "px", "--h": height + "px" } as CSSProperties}
    >
      <pattern
        id={"bg-" + id}
        width={width}
        height={height}
        patternUnits="userSpaceOnUse"
      >
        {art}
      </pattern>
      <rect width="100%" height="100%" fill={"url(#bg-" + id + ")"} />
    </svg>
  );
}

export function Section({
  id,
  title,
  children,
  className = "bg-white",
}: PropsWithChildren<{ id: SectionId; title: string; className?: string }>) {
  const ref = useRef<HTMLElement>(null);
  // Tall panels stick only once their last line has scrolled into view.
  useLayoutEffect(() => {
    const panel = ref.current!;
    const resize = () => {
      panel.style.top = "min(0px, calc(100lvh - " + panel.offsetHeight + "px))";
    };
    const observer = new ResizeObserver(resize);
    observer.observe(panel);
    resize();
    return () => observer.disconnect();
  }, []);
  const Tag = id === "contact" ? "footer" : "section";
  return (
    <>
      {/* Anchor to normal flow even after the panel sticks. */}
      <div id={id} aria-hidden="true" />
      <Tag
        data-section={id}
        ref={ref}
        className={`relative isolate overflow-hidden px-[max(5vw,(100%_-_1200px)/2)] py-[14vh] shadow-[0_-6px_24px_#0004] motion-safe:sticky motion-safe:min-h-lvh ${className}`}
      >
        <Heading large={id === "contact"}>{title}</Heading>
        {children}
        {id !== "contact" && <Pattern id={id} />}
      </Tag>
    </>
  );
}
