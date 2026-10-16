import WorkSection from "@/components/section/work-section";
import ProjectsSection from "@/components/section/projects-section";
import HackathonsSection from "@/components/section/hackathons-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
};

export default function WorkPage() {
  return (
    <main className="flex flex-col gap-12 sm:mt-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">
          Work
        </h1>
        <p className="text-muted-foreground">
          A selection of my experience, projects, and hackathons.
        </p>
      </header>

      <section className="space-y-6">
        <h2 className="text-xl font-bold">Experience</h2>
        <WorkSection />
      </section>

      <ProjectsSection />
      <HackathonsSection />
    </main>
  );
}
