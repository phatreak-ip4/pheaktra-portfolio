"use client";

import React from "react";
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

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="m24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TelegramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/trelaxz",
    Icon: FacebookIcon,
  },
  {
    name: "Telegram",
    href: "https://t.me/rpheaktra",
    Icon: TelegramIcon,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ry-pheak-tra-2075b0315",
    Icon: LinkedInIcon,
  },
];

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

            {/* social blog */}
            <div className="mt-4 flex flex-wrap gap-3">
              {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground transition-all duration-200 hover:scale-105 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon className="size-4" />
                </a>
              ))}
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
                Passion:{" "}
                <span className="text-green-500">
                  Web Developer, Camera Enthusiast
                </span>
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
