import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { useEffect, useRef } from "react";
import { Section } from "../components/Layout";
import { about } from "../data/profile";

export function Hero() {
  const { scrollY } = useScroll();
  const titleY = useTransform(scrollY, (y) => Math.min(y, innerHeight) * 0.35);
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !matchMedia("(pointer:fine)").matches) return;
    function follow(e: MouseEvent) {
      x.set((innerWidth / 2 - e.clientX) / 60);
      y.set(Math.max(0, (innerHeight / 2 - e.clientY) / 60));
    }
    window.addEventListener("mousemove", follow);
    return () => window.removeEventListener("mousemove", follow);
  }, [x, y, reduced]);
  return (
    <header className="relative top-0 isolate h-svh min-h-[560px] overflow-hidden bg-black text-center text-white motion-safe:sticky [@media(max-height:560px)]:min-h-0">
      <motion.h1
        style={{ y: reduced ? 0 : titleY }}
        className="pt-[max(70px,10vh)] text-[min(17vw,19vh,250px)] leading-[.86] font-extrabold tracking-[-.055em]"
      >
        Daniel
        <br />
        Kulakouski
      </motion.h1>
      <motion.img
        src="/grad.PNG"
        alt="Portrait of Daniel"
        style={reduced ? {} : { x, y }}
        className="absolute bottom-0 left-1/2 h-[min(70%,115vw)] max-w-none -translate-x-1/2 drop-shadow-[0_0_30px_#fff3] [@media(max-height:560px)]:h-[66%]"
      />
      <p className="absolute inset-x-[4vw] bottom-6 mx-auto w-fit rounded-full bg-white px-5 py-2.5 text-[clamp(13px,3.6vw,16px)] font-medium text-ink [@media(max-height:560px)]:bottom-2.5">
        Software Engineer II at Amazon
      </p>
    </header>
  );
}
const words = about.split(" ");
export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const paragraph = ref.current!;
    const panel = paragraph.parentElement!;
    let visible = -1;
    function reveal() {
      const count =
        ((0.6 - panel.getBoundingClientRect().top / innerHeight) / 0.6) *
        words.length;
      const next = Math.max(0, Math.min(words.length, Math.ceil(count)));
      if (next === visible) return;
      visible = next;
      Array.from(paragraph.children).forEach((word, i) =>
        word.classList.toggle("opacity-25", i >= count),
      );
    }
    reveal();
    window.addEventListener("scroll", reveal, { passive: true });
    window.addEventListener("resize", reveal);
    return () => {
      window.removeEventListener("scroll", reveal);
      window.removeEventListener("resize", reveal);
    };
  }, [reduced]);
  return (
    <Section
      id="about"
      title="About me."
      className="flex flex-col items-start justify-center bg-iris text-white"
    >
      <p
        ref={ref}
        className="text-[clamp(25px,3.7vw,50px)] leading-[1.14] font-bold tracking-[-.03em]"
      >
        {words.map((word, i) => (
          <span
            key={i}
            className="transition-opacity duration-300 motion-reduce:opacity-100"
          >
            {word}{" "}
          </span>
        ))}
      </p>
    </Section>
  );
}
