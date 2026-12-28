import { useRef } from "react";
import { Section, Button } from "../components/Layout";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import preview from "../generated/resume.webp";

const pdf = "/resume.pdf";
export function Resume() {
  const still = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.32"],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 0]);

  return (
    <Section
      id="resume"
      title="Resume."
      className="bg-ink text-center text-white"
    >
      <motion.a
        style={{ rotate: still ? 0 : rotate, transformPerspective: 1200 }}
        whileHover={still ? undefined : { rotateY: 3, rotateX: 1 }}
        ref={ref}
        href={pdf}
        target="_blank"
        rel="noopener"
        aria-label="Open resume PDF"
        className="shadow-[0_24px_60px_#0008] mx-auto mb-7 block aspect-[8.5/11] max-w-[820px] overflow-hidden rounded-xl bg-white text-ink"
      >
        <img
          src={preview}
          loading="lazy"
          alt="Résumé preview"
          className="w-full"
        />
      </motion.a>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href={pdf}>View résumé</Button>
        <a
          href={pdf}
          download="Daniel-Kulakouski-Resume.pdf"
          className="inline-block rounded-full border border-white px-6 py-3.5 font-bold hover:bg-white/10"
        >
          Download PDF
        </a>
      </div>
    </Section>
  );
}
