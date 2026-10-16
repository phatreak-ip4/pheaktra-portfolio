import { DATA } from "@/data/resume";
import EducationSection from "@/components/section/education-section";
import Markdown from "react-markdown";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main className="flex flex-col gap-12 sm:mt-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">
          About
        </h1>
        <p className="text-muted-foreground">{DATA.description}</p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">WHO AM I?</h2>
        <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
          <Markdown>{DATA.summary}</Markdown>
        </div>
      </section>

      <EducationSection />
    </main>
  );
}
