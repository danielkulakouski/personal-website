import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Section, Button } from "../components/Layout";
import { email } from "../data/profile";

export function Contact() {
  const [status, setStatus] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied!");
    } catch {
      setStatus("Select the address to copy it manually.");
    }
    window.setTimeout(() => setStatus(""), 3000);
  }
  return (
    <Section
      id="contact"
      title="Say hello."
      className="flex flex-col items-center justify-center bg-iris text-white"
    >
      <div className="flex items-center gap-1">
        <a
          className="select-all text-[clamp(16px,4.7vw,46px)] font-medium tracking-tight hover:underline"
          href={"mailto:" + email}
        >
          {email}
        </a>
        <button
          type="button"
          aria-label="Copy email address"
          title="Copy email address"
          onClick={copyEmail}
          className="cursor-pointer rounded-full p-3 hover:bg-white/20"
        >
          {status === "Copied!" ? <Check /> : <Copy />}
        </button>
      </div>
      <span role="status" className="h-10">
        {status}
      </span>
      <div className="flex gap-3 p-1.5">
        <Button href="https://www.linkedin.com/in/danielkulakouski">
          LinkedIn
        </Button>
        <Button href="https://github.com/danielkulakouski">GitHub</Button>
      </div>
      <p className="mt-16 text-sm text-white/85">
        Designed and built by Daniel Kulakouski.
      </p>
    </Section>
  );
}
