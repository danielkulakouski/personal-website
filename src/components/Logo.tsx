import { useRef, useEffect } from "react";

// The original chrome rotation is packed into 10 columns by 12 rows.
export function Logo() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const image = new Image();
    let request = 0,
      previous = 0,
      position = 0,
      frame = -1,
      lastY = scrollY,
      speed = 0,
      disposed = false;
    function tick(now: number) {
      const dt = Math.min(50, now - previous);
      previous = now;
      const change = scrollY - lastY;
      lastY = scrollY;
      speed = Math.max(
        -0.19,
        Math.min(0.19, speed * Math.exp(-dt / 160) + change * 0.00068),
      );
      position = (position + dt * (0.024 + speed) + 120) % 120;
      const index = Math.floor(position);
      if (frame !== index) {
        frame = index;
        ctx!.clearRect(0, 0, 144, 80);
        ctx!.drawImage(
          image,
          (index % 10) * 144,
          Math.floor(index / 10) * 80,
          144,
          80,
          0,
          0,
          144,
          80,
        );
      }
      request = requestAnimationFrame(tick);
    }
    function refresh() {
      cancelAnimationFrame(request);
      canvas.hidden = true;
      if (media.matches || disposed) return;
      if (image.naturalWidth) {
        canvas.hidden = false;
        lastY = scrollY;
        previous = performance.now();
        request = requestAnimationFrame(tick);
      } else if (!image.src)
        void import("../art/DK-frames.webp?url").then(({ default: url }) => {
          if (!disposed) image.src = url;
        });
    }
    image.onload = refresh;
    media.addEventListener("change", refresh);
    refresh();
    return () => {
      disposed = true;
      cancelAnimationFrame(request);
      media.removeEventListener("change", refresh);
    };
  }, []);
  return (
    <span className="relative block h-[34px] w-[60px]" aria-hidden="true">
      <img src="/dk.png" alt="" className="size-full object-contain" />
      <canvas
        hidden
        ref={ref}
        width={144}
        height={80}
        className="absolute inset-0 size-full bg-black"
      />
    </span>
  );
}
