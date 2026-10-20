import SkillCard from "@/components/skillCard";
import { BlurFade } from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills",
};
const BLUR_FADE_DELAY = 0.04;

export default function SkillsPage() {
  return (
    <main className="mt-10 flex flex-col gap-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">
          Skills
        </h1>
        <p className="text-muted-foreground">
          Technologies and tools I use to build web and software projects.
        </p>
      </header>

      <section id="skills" className="flex flex-col gap-y-6">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <div className="flex flex-col gap-y-2">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono tracking-widest uppercase">
              <span className="h-px w-6 bg-emerald-400"></span>
              Skills
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              My Tech Stack
            </h2>
            <p className="text-muted-foreground text-sm">
              Technologies and tools I use to craft scalable, performant, and
              visually polished digital experiences.
            </p>
          </div>
        </BlurFade>

        <div className="flex flex-col gap-4">
          {DATA.skills.map((group, id) => (
            <SkillCard
              key={group.category}
              group={group}
              BLUR_FADE_DELAY={BLUR_FADE_DELAY}
              id={id}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
