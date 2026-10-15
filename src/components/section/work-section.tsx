/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return null;
  }

  return (
    <img
      src={src}
      alt={alt}
      className="hidden"
      onError={() => setImageError(true)}
    />
  );
}

export default function WorkSection() {
  return (
    <div className="relative w-full font-mono">
      {/* Timeline vertical line */}
      <div
        aria-hidden="true"
        className="absolute left-[5px] top-2 bottom-2 w-px bg-emerald-500/30 sm:left-[6px]"
      />

      <Accordion
        type="single"
        collapsible
        className="grid w-full gap-10 sm:gap-12"
      >
        {DATA.work.map((work, index) => (
          <AccordionItem
            key={work.company}
            value={work.company}
            className="relative grid w-full gap-0 border-b-0 pl-7 sm:pl-9"
          >
            {/* Green timeline marker */}
            <span
              aria-hidden="true"
              className="absolute left-0 top-[5px] z-10 size-3 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.35)] sm:left-[1px]"
            />

            {/* Job title and date */}
            <AccordionTrigger className="group cursor-pointer rounded-none p-0 text-left hover:no-underline [&>svg]:hidden">
              <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <div className="flex min-w-0 items-center gap-2">
                  <h3 className="text-base font-bold leading-snug tracking-tight sm:text-lg">
                    {work.title}
                  </h3>

                  <span className="relative inline-flex size-4 shrink-0 items-center justify-center">
                    <ChevronRight
                      className={cn(
                        "absolute size-3.5 text-emerald-400 transition-all duration-200",
                        "opacity-0 translate-x-0",
                        "group-hover:translate-x-1 group-hover:opacity-100",
                        "group-data-[state=open]:hidden",
                      )}
                    />

                    <ChevronDown
                      className={cn(
                        "absolute size-3.5 text-emerald-400 transition-transform duration-200",
                        "opacity-0",
                        "group-data-[state=open]:opacity-100",
                      )}
                    />
                  </span>
                </div>

                <span className="shrink-0 text-left text-[11px] font-normal tabular-nums text-zinc-500 sm:text-right sm:text-xs">
                  {work.start} - {work.end ?? "Present"}
                </span>
              </div>
            </AccordionTrigger>

            {/* Company logo + name */}
            <div className="mt-3 flex items-center gap-2.5">
              {work.logoUrl && (
                <img
                  src={work.logoUrl}
                  alt={`${work.company} logo`}
                  className="size-6 shrink-0 border rounded-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              )}

              <span className="text-sm font-medium text-emerald-400">
                {work.company}
              </span>
            </div>

            {/* Work description */}
            <AccordionContent className="overflow-visible pb-0 pt-0">
              <div className="pt-2.5">
                <p className="text-xs leading-6 sm:text-sm sm:leading-[1.8]">
                  {work.description}
                </p>

                {/* Default data preserved; no extra fields required */}
                {work.logoUrl && (
                  <LogoImage src={work.logoUrl} alt={work.company} />
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
