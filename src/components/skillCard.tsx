
"use client";
import { useState } from "react";
import BlurFade from "./magicui/blur-fade";
import { iconMap } from "./iconMap";

type SkillTechnology = {
  name: string;
  icon?: string;
};

type SkillGroup = {
  category: string;
  icon?: string;
  technologies: ReadonlyArray<SkillTechnology>;
};

type SkillCardProps = {
  group: SkillGroup;
  BLUR_FADE_DELAY: number;
  id: number;
};

function SkillCard({ group, BLUR_FADE_DELAY, id }: SkillCardProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <BlurFade delay={BLUR_FADE_DELAY * 10 + id * 0.05}>
      <div className="group border bg-card/40 hover:bg-card/80 border-border/60 hover:border-border transition-all duration-300 rounded-2xl p-6 flex flex-col relative">
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-start justify-between cursor-pointer select-none"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
            {(() => {
              const GroupIcon = group?.icon ? iconMap[group.icon] : undefined;
              return GroupIcon ? <GroupIcon className="size-6" /> : null;
            })()}
            </div>
            <div className="flex flex-col">
              <h3 className="text-lg font-semibold text-foreground tracking-wide">
                {group.category}
              </h3>
              <span className="text-xs text-muted-foreground font-mono">
                {group.technologies.length} technologies
              </span>
            </div>
          </div>

          {/* Toggle Arrow Icon with rotation */}
          <div className="text-muted-foreground group-hover:text-emerald-400 p-2">
            <svg
              className={`size-5 transform transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>

        {/* Smooth Expand/Collapse Animation Container */}
        <div
          className={`grid transition-all duration-300 ease-in-out ${
            isOpen
              ? "grid-rows-[1fr] opacity-100 pt-4 mt-4 border-t border-border/40"
              : "grid-rows-[0fr] opacity-0 pt-0 mt-0 border-t-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="flex flex-wrap gap-2">
              {group.technologies.map((tech) => (
                <div
                  key={tech.name}
                  className="border border-border/80 bg-background/60 hover:bg-background rounded-full px-3.5 py-1.5 flex items-center gap-2 transition-colors"
                >
                  {(() => {
                    const TechIcon = tech?.icon ? iconMap[tech.icon] : undefined;
                    return TechIcon ? <TechIcon className="size-3.5 rounded overflow-hidden object-contain" /> : null;
                  })()}
                  <span className="text-foreground text-xs font-medium">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </BlurFade>
  );
}
export default SkillCard;
