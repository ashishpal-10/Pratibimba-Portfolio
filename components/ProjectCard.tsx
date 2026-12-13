"use client";
import Image from "next/image";
import { useLang } from "./LanguageProvider";
import { Arrow } from "./Icons";
import { Reveal, RepoLink, RoundArrow } from "./Ui";
import type { Dict } from "@/data/en";
type P = Dict["projects"]["items"][number];
type Segments = P["paragraphs"][number];

function RichSegments({ segments }: { segments: Segments }) {
  return (
    <>
      {segments.map((s, i) =>
        "highlight" in s && s.highlight ? (
          <em key={i}>{s.text}</em>
        ) : (
          <span key={i}>{s.text}</span>
        ),
      )}
    </>
  );
}

export default function ProjectCard({ p, flip }: { p: P; flip: boolean }) {
  const { t } = useLang();
  const d = t.projects;
  const img = p.images[0];
  return (
    <article className="relative py-6 sm:py-8 md:py-12">
      
      <div className="relative rounded-card bg-bg p-4 sm:p-5 md:p-8">
        <Reveal
          className={`relative grid items-center gap-6 md:grid-cols-2 md:gap-14 ${flip ? "md:[&>*:first-child]:order-2" : ""}`}
        >
          <div className="relative mx-auto w-full max-w-full sm:max-w-[520px]">
            <div className="relative aspect-[16/9] overflow-hidden rounded-card">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width:640px) 90vw, (max-width:1024px) 45vw, 520px"
                className="object-cover"
              />
            </div>
            {p.liveUrl && (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${d.label}: ${p.title}`}
                className="absolute right-2 top-[40%] flex h-11 w-11 items-center justify-center rounded-full bg-hi text-bg ring-4 ring-bg md:h-14 md:w-14 md:ring-8"
              >
                <Arrow dir="ne" />
              </a>
            )}
          </div>
          <div>
            <h3 className="font-sans text-[18px] font-bold md:text-[20px]">{p.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((g) => (
                <li key={g} className="tag">
                  {g}
                </li>
              ))}
            </ul>
            <div className="mt-6 max-w-[440px] space-y-4">
              {p.paragraphs.map((para, i) => (
                <p key={i} className="body-copy text-[12px] md:text-[14px]">
                  <RichSegments segments={para} />
                </p>
              ))}
            </div>

            {p.githubUrl && (
              <div className="mt-6">
                <RepoLink href={p.githubUrl} label={`GitHub: ${p.title}`} />
              </div>
            )}

          </div>
        </Reveal>
      </div>
    </article>
  );
}
