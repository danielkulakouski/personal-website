import { useEffect, useRef } from "react";
import { Section, Button } from "../components/Layout";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import worker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

const pdf = "/resume.pdf";
export function Resume() {
  const still = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.32"],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 0]);
  useEffect(() => {
    const preview = ref.current!;
    let disposed = false;
    let disposePdf: (() => void) | undefined;
    async function render() {
      const pdfjs = await import("pdfjs-dist");
      if (disposed) return;
      pdfjs.GlobalWorkerOptions.workerSrc = worker;
      const task = pdfjs.getDocument(pdf);
      disposePdf = () => void task.destroy();
      const doc = await task.promise;
      const pages = [];
      for (let n = 1; n <= doc.numPages; n++) {
        const page = await doc.getPage(n);
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvas, viewport }).promise;
        pages.push(canvas);
      }
      if (!disposed) preview.replaceChildren(...pages);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        render().catch(() => {
          if (!disposed)
            preview.textContent = "Preview unavailable. Tap to open the PDF.";
        });
      },
      { rootMargin: "1200px" },
    );
    observer.observe(preview);
    return () => {
      disposed = true;
      observer.disconnect();
      disposePdf?.();
    };
  }, []);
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
        className="shadow-[0_24px_60px_#0008] mx-auto mb-7 block aspect-[8.5/11] max-w-[820px] overflow-hidden rounded-xl bg-white text-ink [&_canvas]:w-full"
      >
        Loading preview…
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
