import { DATA } from "@/data/resume";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills",
};

export default function SkillsPage() {
  return (
    <main className="flex flex-col gap-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">
          Skills
        </h1>
        <p className="text-muted-foreground">
          Technologies and tools I use to build web and software projects.
        </p>
      </header>

      <section aria-label="Technology skills">
        <ul className="flex flex-wrap gap-2">
          {DATA.skills.map((skill) => (
            <li
              key={skill.name}
              className="flex h-10 items-center gap-2 rounded-xl border bg-background px-4 ring-2 ring-border/20"
            >
              {skill.icon && (
                <skill.icon
                  aria-hidden="true"
                  className="size-4 rounded object-contain"
                />
              )}
              <span className="text-sm font-medium">{skill.name}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
