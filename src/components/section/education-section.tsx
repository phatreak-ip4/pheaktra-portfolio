import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

const timelineColors = [
  {
    marker: "bg-cyan-400",
    label: "border-cyan-400/25 bg-cyan-400/[0.07]",
  },
  {
    marker: "bg-blue-500",
    label: "border-blue-500/25 bg-blue-500/[0.07]",
  },
  {
    marker: "bg-purple-500",
    label: "border-purple-500/25 bg-purple-500/[0.07]",
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="relative">
      <div className="flex min-h-0 flex-col gap-y-6">
        <BlurFade delay={BLUR_FADE_DELAY * 7}>
          <h2 className="text-xl font-bold">Education</h2>
        </BlurFade>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[5px] top-2 w-px bg-cyan-400/30"
          />

          <div className="flex flex-col gap-10 sm:gap-12">
            {DATA.education.map((education, index) => {
              const colors = timelineColors[index % timelineColors.length];

              return (
                <BlurFade
                  key={`${education.school}-${education.start}`}
                  delay={BLUR_FADE_DELAY * 8 + index * 0.05}
                >
                  <article className="relative pl-7 sm:pl-9">
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-[9px] size-[9px] rounded-full shadow-[0_0_10px_rgba(34,211,238,0.3)] ${colors.marker}`}
                    />

                    <div className="flex flex-col gap-3">
                      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <span
                          className={`inline-flex w-fit items-center rounded-full border px-3 py-1 text-[10px] font-medium sm:text-xs ${colors.label}`}
                        >
                          {education.degree}
                        </span>

                        <span className="text-xs tabular-nums">
                          {education.start} - {education.end}
                        </span>
                      </div>

                      <Link
                        href={education.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex w-fit max-w-full items-center gap-2.5"
                      >
                        {education.logoUrl && (
                          <Image
                            src={education.logoUrl}
                            alt=""
                            width={32}
                            height={32}
                            className="size-7 shrink-0 rounded-md border border-white/10 bg-white/[0.03] p-1 object-contain sm:size-8"
                          />
                        )}

                        <h3 className="text-base font-bold leading-snug tracking-tight sm:text-lg">
                          {education.school}
                        </h3>

                        <ArrowUpRight
                          className="size-3.5 shrink-0 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>

                      {education.description && (
                        <p className="text-xs leading-6 sm:text-sm sm:leading-7">
                          {education.description}
                        </p>
                      )}
                    </div>
                  </article>
                </BlurFade>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
