import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { Section } from "../components/Layout";
import { toolkit } from "../data/profile";

// Break long categories into balanced rows without hard-coded item indexes.
const rows = toolkit.flatMap(({ items }) => {
  const names = items.split(", ");
  const middle = Math.floor(names.length / 2);
  return names.length > 6
    ? [names.slice(0, middle), names.slice(middle)]
    : [names];
});

export function Toolkit() {
  const [paused, setPaused] = useState(false);
  return (
    <Section
      id="toolkit"
      title="My toolkit."
      className="flex flex-col justify-center bg-black text-white"
    >
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        className="mb-7 flex w-fit cursor-pointer items-center gap-2 rounded-full border border-white/50 px-4 py-2 text-sm hover:bg-white hover:text-black motion-reduce:hidden"
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
        {paused ? "Play" : "Pause"}
      </button>
      <div className={paused ? "" : "sr-only motion-reduce:not-sr-only"}>
        <dl className="grid gap-4">
          {toolkit.map(({ title, items }) => (
            <div key={title}>
              <dt className="text-sm uppercase tracking-widest">{title}</dt>
              <dd className="text-[clamp(24px,3vw,46px)] text-[#a9bcff]">
                {items}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {!paused && (
        <div
          aria-hidden="true"
          className="overflow-hidden motion-reduce:hidden"
        >
          {rows.map((row, i) => (
            <div className="ticker" key={i}>
              {[0, 1].map((copy) => (
                <div key={copy}>
                  {[...row, ...row, ...row].map((name, j) => (
                    <span key={j} className="hover:text-white">
                      {name},{" "}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}
