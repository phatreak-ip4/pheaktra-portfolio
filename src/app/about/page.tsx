import { DATA } from "@/data/resume";
import Markdown from "react-markdown";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main className="flex flex-col gap-12">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">
          About
        </h1>
        <p className="text-muted-foreground">{DATA.description}</p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">My Story</h2>
        <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
          <Markdown>{DATA.summary}</Markdown>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-bold">Education</h2>
        <div className="flex flex-col gap-6">
          {DATA.education.map((education) => (
            <a
              key={education.school}
              href={education.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Image
                  src={education.logoUrl}
                  alt=""
                  width={40}
                  height={40}
                  className="size-10 flex-none rounded-full border object-contain p-1"
                />
                <div className="min-w-0">
                  <h3 className="font-semibold">{education.school}</h3>
                  <p className="text-sm text-muted-foreground">
                    {education.degree}
                  </p>
                </div>
              </div>
              <p className="flex-none text-right text-xs text-muted-foreground">
                {education.start} - {education.end}
              </p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
