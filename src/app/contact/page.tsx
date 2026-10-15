import { DATA } from "@/data/resume";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <main className="flex flex-col gap-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">
          Contact
        </h1>
        <p className="text-muted-foreground">
          Get in touch about a project, opportunity, or collaboration.
        </p>
      </header>

      <section aria-label="Contact information" className="grid gap-5">
        <a
          href={`mailto:${DATA.contact.email}`}
          className="flex items-center gap-3 text-sm hover:text-primary"
        >
          <Mail aria-hidden="true" className="size-4" />
          {DATA.contact.email}
        </a>
        <a
          href={`tel:${DATA.contact.tel}`}
          className="flex items-center gap-3 text-sm hover:text-primary"
        >
          <Phone aria-hidden="true" className="size-4" />
          {DATA.contact.tel}
        </a>
        <a
          href={DATA.locationLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 text-sm hover:text-primary"
        >
          <MapPin aria-hidden="true" className="size-4" />
          {DATA.location}
        </a>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Find me online</h2>
        <div className="flex flex-wrap gap-3">
          {Object.entries(DATA.contact.social)
            .filter(([, social]) => social.url.startsWith("http"))
            .map(([key, social]) => {
              const Icon = social.icon;

              return (
                <a
                  key={key}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm hover:bg-muted"
                >
                  <Icon aria-hidden="true" className="size-4" />
                  {social.name}
                </a>
              );
            })}
        </div>
      </section>
    </main>
  );
}
