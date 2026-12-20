import type { CSSProperties, ReactNode } from "react";
import { SiAppstore, SiGoogleplay } from "react-icons/si";
import { FiLayers } from "react-icons/fi";
import { HeroPipeline } from "./HeroPipeline";
import { GithubIcon, LinkedinIcon } from "./icons";
import { ThemeToggle } from "./ThemeToggle";
import { StatusBadge } from "./ui";
import { STATS } from "./stats";

const REVEAL = (delay: string): CSSProperties =>
  ({ "--reveal-delay": delay }) as CSSProperties;

const MENU: Array<{ label: string; href: string; primary?: boolean }> = [
  { label: "Work", href: "#projects", primary: true },
  { label: "About", href: "#about" },
  { label: "Writing", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

const CV_URL =
  "https://drive.google.com/file/d/1Wtk6J8Aer9rtDZB10UWaOrfCU7qbfHf9/view?usp=sharing";

export function Hero() {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 py-20 sm:px-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,var(--hero-glow),transparent_60%)]" />

      <div className="absolute right-6 top-6 z-20 sm:right-10">
        <ThemeToggle />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <div className="reveal mb-8" style={REVEAL("0.1s")}>
          <StatusBadge>Available for work</StatusBadge>
        </div>

        <h1
          className="reveal text-[48px] font-bold leading-[1.02] tracking-[-0.03em] text-foreground sm:text-[80px] md:text-[96px]"
          style={REVEAL("0.2s")}
        >
          Faysal Ahmed<span className="text-accent">.</span>
        </h1>

        <p
          className="reveal mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
          style={REVEAL("0.35s")}
        >
          Mobile &amp; full-stack engineer building web, mobile and admin
          products <span className="text-foreground">that ship.</span>
        </p>

        <dl
          className="reveal mt-8 grid w-full max-w-xl grid-cols-3 divide-x divide-border overflow-hidden rounded-2xl border border-border-strong bg-surface/60 backdrop-blur"
          style={REVEAL("0.45s")}
        >
          <Stat value={STATS.projects} label="Total Projects" icon={<FiLayers />} highlight />
          <Stat value={STATS.playStore} label="On Play Store" icon={<SiGoogleplay />} />
          <Stat value={STATS.appStore} label="On App Store" icon={<SiAppstore />} />
        </dl>

        <div className="reveal mt-12 w-full" style={REVEAL("0.55s")}>
          <HeroPipeline />
        </div>

        <nav
          aria-label="Sections"
          className="reveal mt-12 flex max-w-2xl flex-wrap items-center justify-center gap-2.5"
          style={REVEAL("0.65s")}
        >
          {MENU.map((m) =>
            m.primary ? (
              <a
                key={m.href}
                href={m.href}
                className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-85"
              >
                {m.label} <span aria-hidden>→</span>
              </a>
            ) : (
              <a
                key={m.href}
                href={m.href}
                className="inline-flex items-center rounded-lg border border-border-strong bg-surface/50 px-5 py-2.5 text-sm font-medium text-foreground backdrop-blur transition-colors hover:border-accent hover:text-accent"
              >
                {m.label}
              </a>
            )
          )}
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-accent px-5 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-background"
          >
            Download CV <span aria-hidden>↓</span>
          </a>
        </nav>

        <div
          className="reveal mt-8 flex items-center gap-3"
          style={REVEAL("0.75s")}
        >
          <IconLink href="https://github.com/faysalewucse" label="GitHub">
            <GithubIcon />
          </IconLink>
          <IconLink
            href="https://www.linkedin.com/in/faysal-ahmed-me"
            label="LinkedIn"
          >
            <LinkedinIcon />
          </IconLink>
        </div>
      </div>
    </section>
  );
}

function Stat({
  value,
  label,
  icon,
  highlight,
}: {
  value: number | string;
  label: string;
  icon: ReactNode;
  highlight?: boolean;
}) {
  return (
    <div
      className={`relative flex flex-col items-center gap-1.5 px-3 py-5 sm:px-6 ${
        highlight ? "bg-accent-soft/40" : ""
      }`}
    >
      {highlight && (
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
      )}
      <dt className="order-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted sm:text-[11px]">
        <span aria-hidden className="text-[12px] text-foreground/70">
          {icon}
        </span>
        {label}
      </dt>
      <dd className="order-1 text-3xl font-bold leading-none tracking-tight text-accent tabular-nums sm:text-[40px]">
        {value}
      </dd>
    </div>
  );
}

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-muted transition-colors hover:border-accent hover:text-accent"
    >
      {children}
    </a>
  );
}
