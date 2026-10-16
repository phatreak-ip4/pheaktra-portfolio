
import { DATA } from "@/data/resume";
import { BlurFade } from "@/components/magicui/blur-fade";
import { MagicCard } from "@/components/magicui/magic-card";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with me for projects, opportunities, and collaborations.",
};

export default function ContactPage() {
  const contactItems = [
    {
      label: "Email",
      value: DATA.contact.email,
      href: `mailto:${DATA.contact.email}`,
      icon: Mail,
    },
    {
      label: "Phone",
      value: DATA.contact.tel,
      href: `tel:${DATA.contact.tel}`,
      icon: Phone,
    },
    {
      label: "Location",
      value: DATA.location,
      href: DATA.locationLink,
      icon: MapPin,
      external: true,
    },
  ];

  const socialLinks = Object.entries(DATA.contact.social).filter(
    ([, social]) => social.url.startsWith("http"),
  );

  return (
    <main className="flex flex-col gap-12 sm:mt-10">
      {/* Header */}
      <BlurFade delay={0.1} inView>
        <header className="relative space-y-4">
          <p className="text-sm font-medium text-muted-foreground">
            GET IN TOUCH
          </p>

          <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Let&apos;s work together.
          </h1>

          <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            Have a project in mind, an exciting opportunity, or just want to
            connect? I&apos;d love to hear from you.
          </p>
        </header>
      </BlurFade>

      {/* Contact information */}
      <section
        aria-label="Contact information"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {contactItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <BlurFade
              key={item.label}
              delay={0.2 + index * 0.1}
              inView
            >
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={
                  item.external ? "noopener noreferrer" : undefined
                }
                className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <MagicCard
                  className="h-full rounded-xl border border-border/60"
                  gradientColor="var(--muted)"
                >
                  <div className="flex min-h-40 flex-col justify-between gap-6 p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex size-11 items-center justify-center rounded-xl border border-border bg-background">
                        <Icon
                          aria-hidden="true"
                          className="size-5"
                        />
                      </div>

                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>

                    <div className="space-y-1">
                      <h2 className="text-sm font-medium text-muted-foreground">
                        {item.label}
                      </h2>

                      <p className="break-words text-sm font-semibold">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </MagicCard>
              </a>
            </BlurFade>
          );
        })}
      </section>

      {/* Social links */}
      <BlurFade delay={0.5} inView>
        <section className="space-y-5">
          <div className="space-y-2">
            <h2 className="text-xl font-bold tracking-tight">
              Find me online
            </h2>

            <p className="text-sm text-muted-foreground">
              Connect with me through my social platforms.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {socialLinks.map(([key, social], index) => {
              const Icon = social.icon;

              return (
                <BlurFade
                  key={key}
                  delay={0.55 + index * 0.05}
                  inView
                >
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${social.name}`}
                    className="group inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium transition-colors duration-200 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-4"
                    />

                    <span>{social.name}</span>

                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </BlurFade>
              );
            })}
          </div>
        </section>
      </BlurFade>

      {/* Closing message */}
      <BlurFade delay={0.65} inView>
        <section className="rounded-2xl border border-border bg-muted/30 p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <h2 className="text-lg font-semibold">
                Have something in mind?
              </h2>

              <p className="max-w-lg text-sm leading-6 text-muted-foreground">
                Whether it&apos;s a new project, a collaboration, or a
                question, feel free to reach out.
              </p>
            </div>

            <a
              href={`mailto:${DATA.contact.email}`}
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Mail aria-hidden="true" className="size-4" />
              Contact me
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </section>
      </BlurFade>
    </main>
  );
}