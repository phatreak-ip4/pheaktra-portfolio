"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { MorphingText } from "@/components/ui/morphing-text";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { DATA } from "@/data/resume";
import Markdown from "react-markdown";
import EducationSection from "@/components/section/education-section";
import HackathonsSection from "@/components/section/hackathons-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import { OrbitAvatar } from "@/components/orbit-avatar";
import SkillCard from "@/components/skillCard";

import {
  AnimatedSpan,
  Terminal,
  TypingAnimation,
} from "@/components/ui/terminal";

const BLUR_FADE_DELAY = 0.04;

const slugs = [
  "typescript",
  "laravel",
  "javascript",
  "react",
  "flutter",
  "android",
  "html5",
  "nodedotjs",
  "nextdotjs",
  "postgresql",
  "vercel",
  "git",
  "github",
  "gitlab",
  "androidstudio",
  "figma",
];

const images = slugs.map(
  (slug) => `https://cdn.simpleicons.org/${slug}/${slug}`,
);

export default function Page() {
  return (
    <main>
      <BlurFade
        delay={BLUR_FADE_DELAY * 0.5}
        className="flex flex-col gap-14 relative"
      >
        <section id="hero" className="mt-10">
          <div className="mx-auto w-full">
            <div className="flex flex-row items-center justify-between gap-3 sm:gap-6">
              <div className="min-w-0 flex-1 space-y-2 text-left">
                <BlurFadeText
                  delay={BLUR_FADE_DELAY}
                  className="text-2xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                  yOffset={8}
                  text={`Hello, I'm ${DATA.name}`}
                />
                <MorphingText
                  className="mx-0 h-8 max-w-full text-left text-lg sm:h-10 sm:text-xl md:text-2xl lg:text-4xl"
                  texts={["Web Developer", "Graphics Enthusiast"]}
                />
                <BlurFadeText
                  className="max-w-2xl text-sm text-muted-foreground sm:text-base md:text-lg lg:text-xl"
                  delay={BLUR_FADE_DELAY}
                  text={DATA.description}
                />
              </div>
              <BlurFade delay={BLUR_FADE_DELAY} className="shrink-0">
                <OrbitAvatar
                  images={images}
                  src={DATA.avatarUrl}
                  alt={DATA.name}
                  fallback={DATA.initials}
                  className="w-40 sm:w-64 md:w-80"
                />
              </BlurFade>
            </div>
          </div>
        </section>
        <section>
          <Terminal className="h-auto max-h-none">
            <TypingAnimation>&gt; const developer = &#123;</TypingAnimation>
            <AnimatedSpan className="pl-4">
              <span>
                Full Name: <span className="text-green-500">Ry Pheaktra</span>,
              </span>
            </AnimatedSpan>
            <AnimatedSpan className="pl-4">
              <span>
                Role: <span className="text-green-500">Web Developer</span>,
              </span>
            </AnimatedSpan>
            <AnimatedSpan className="pl-4">
              <span>
                location:{" "}
                <span className="text-green-500">
                  Kandal &amp; Phnom Penh, Cambodia
                </span>
                ,
              </span>
            </AnimatedSpan>
            <AnimatedSpan className="pl-4">
              <span>
                Stack: [<span className="text-yellow-500">Front-End </span>&{" "}
                <span className="text-yellow-500">Back-End</span>],
              </span>
            </AnimatedSpan>
            <AnimatedSpan className="pl-4">
              <span>
                Passion: <span className="text-green-500">Web Developer, Camera Enthusiast</span>
              </span>
            </AnimatedSpan>
            <AnimatedSpan>&#125;;</AnimatedSpan>
          </Terminal>
        </section>
        <section id="about">
          <div className="flex min-h-0 flex-col gap-y-4">
            <BlurFade delay={BLUR_FADE_DELAY * 3}>
              <h2 className="text-xl font-bold">About</h2>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 4}>
              <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
                <Markdown>{DATA.summary}</Markdown>
              </div>
            </BlurFade>
          </div>
        </section>

        <section id="work">
          <div className="flex min-h-0 flex-col gap-y-6">
            <BlurFade delay={BLUR_FADE_DELAY * 5}>
              <h2 className="text-xl font-bold">Work Experience</h2>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 6}>
              <WorkSection />
            </BlurFade>
          </div>
        </section>

        <EducationSection />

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

        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <ProjectsSection />
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 13}>
          <HackathonsSection />
        </BlurFade>
      </BlurFade>
    </main>
  );
}
