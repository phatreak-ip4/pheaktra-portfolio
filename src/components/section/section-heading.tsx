interface SectionHeadingProps {
  label: string;
  title: string;
  description: string;
}

export default function SectionHeading({
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-y-4">
      <div className="flex w-full items-center">
        <div className="h-px flex-1 bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
        <div className="z-10 rounded-xl border bg-primary px-4 py-1">
          <span className="text-sm font-medium text-background">{label}</span>
        </div>
        <div className="h-px flex-1 bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
      </div>

      <div className="flex flex-col items-center justify-center gap-y-3">
        <h2 className="text-center text-3xl font-bold tracking-tighter sm:text-4xl">
          {title}
        </h2>
        <p className="text-balance text-center text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
