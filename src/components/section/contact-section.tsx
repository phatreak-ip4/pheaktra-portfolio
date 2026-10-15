import { RetroGrid } from "@/components/ui/retro-grid";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  return (
    <footer className="relative left-1/2 isolate mt-12 flex h-32 w-screen -translate-x-1/2 items-center justify-center overflow-hidden bg-background px-6 text-center text-muted-foreground">
      <RetroGrid
        aria-hidden="true"
        angle={65}
        cellSize={48}
        className="z-0"
        darkLineColor="rgba(255, 255, 255, 0.18)"
        lightLineColor="rgba(0, 0, 0, 0.18)"
        opacity={0.6}
      />
      <div className="relative z-10 space-y-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em]">
        <p>
          &copy; {new Date().getFullYear()} {DATA.name}
        </p>
        <p>Built with Next.js, shadcn/ui, Tailwind CSS and Magic UI.</p>
      </div>
    </footer>
  );
}
