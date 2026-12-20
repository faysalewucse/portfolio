"use client";

import Image from "next/image";
import { useState } from "react";
import {
  CLIENT_PROJECTS as PROJECTS,
  type AgencyProject,
} from "./clientWorkData";
import { Pill, Section, SectionHeading } from "./ui";


const SHOT_COUNT = PROJECTS.reduce(
  (sum, p) => sum + p.shots.length + (p.phone ? 1 : 0),
  0
);

export function ClientWork() {
  return (
    <Section id="client-work" n="" label="Client Work">
      <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <SectionHeading>Products I&apos;ve built for clients.</SectionHeading>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Websites, mobile apps and admin portals I designed and shipped
            end-to-end for businesses across healthcare, retail, finance and
            education, alongside my day job.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            This work is the start of{" "}
            <a
              href="https://shokhersoft.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              ShokherSoft
            </a>{" "}
            — the software agency I dream of building: a small team that
            designs, builds and supports products end-to-end for businesses
            that want to grow.
          </p>
        </div>
        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          {PROJECTS.length} projects · {SHOT_COUNT} screens
        </span>
      </div>

      <ul className="flex flex-col gap-10">
        {PROJECTS.map((p) => (
          <li key={p.name} className="scroll-reveal">
            <AgencyCard project={p} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function AgencyCard({ project }: { project: AgencyProject }) {
  const [active, setActive] = useState(0);
  const current = project.shots[active];

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-surface/60">
      <div className="flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-4">
          <div
            className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-border ${
              project.logoDark ? "bg-black" : "bg-white"
            }`}
          >
            <Image
              src={project.logo}
              alt=""
              fill
              sizes="56px"
              className="object-contain p-2"
            />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
              {project.category}
            </p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {project.name}
            </h3>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
              {project.desc}
            </p>
            {project.stack && (
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <Pill key={t}>{t}</Pill>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2 lg:justify-end">
          {project.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {l.label} <span aria-hidden>↗</span>
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-border bg-background/40 p-4 sm:p-6">
        <div
          className={`grid items-end gap-4 sm:gap-6 ${
            project.phone ? "grid-cols-[minmax(0,1fr)_auto]" : ""
          }`}
        >
          <figure className="min-w-0">
            <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-[0_12px_40px_-12px_rgba(0,0,0,0.35)]">
              <div className="flex h-7 items-center gap-1.5 border-b border-border px-3">
                <span className="h-2 w-2 rounded-full bg-border-strong" />
                <span className="h-2 w-2 rounded-full bg-border-strong" />
                <span className="h-2 w-2 rounded-full bg-border-strong" />
                <span className="ml-3 truncate font-mono text-[10px] uppercase tracking-widest text-muted">
                  {current.label}
                </span>
              </div>
              <div className="relative aspect-[1400/846]">
                <Image
                  key={current.src}
                  src={current.src}
                  alt={`${project.name} — ${current.label}`}
                  fill
                  sizes="(max-width: 1024px) 80vw, 800px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </figure>

          {project.phone && (
            <div className="w-[22vw] max-w-[150px] min-w-[72px] rounded-[1.1rem] border border-border-strong bg-black p-[4px] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.5)]">
              <div className="relative aspect-[1080/2400] overflow-hidden rounded-[0.85rem]">
                <Image
                  src={project.phone}
                  alt={`${project.name} mobile app`}
                  fill
                  sizes="150px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          )}
        </div>

        {project.shots.length > 1 && (
          <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
            {project.shots.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show ${s.label}`}
                aria-pressed={i === active}
                className={`group/thumb shrink-0 text-left transition-opacity ${
                  i === active ? "opacity-100" : "opacity-60 hover:opacity-100"
                }`}
              >
                <div
                  className={`relative aspect-[1400/846] w-28 overflow-hidden rounded-md border sm:w-32 ${
                    i === active ? "border-accent" : "border-border"
                  }`}
                >
                  <Image
                    src={s.src}
                    alt=""
                    fill
                    sizes="128px"
                    className="object-cover object-top"
                  />
                </div>
                <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-widest text-muted">
                  {s.label}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
