import { Scale, Search, Bell } from "lucide-react";

export const Header = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-gradient-judicial shadow-paper">
            <Scale className="h-5 w-5 text-primary-foreground" strokeWidth={1.5} />
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-600 tracking-tight text-ink">LAOS</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Legal Action Orchestration
            </div>
          </div>
        </div>

        <nav className="hidden items-center gap-1 text-sm md:flex">
          {["Dashboard", "Cases", "Verification", "Departments", "Audit Trail"].map((l, i) => (
            <a
              key={l}
              href="#"
              className={`rounded-sm px-3 py-1.5 transition-colors ${
                i === 0
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
              }`}
            >
              {l}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative hidden lg:block">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Search case no., directive, department…"
              className="h-9 w-72 rounded-sm border border-input bg-card pl-8 pr-3 text-sm placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
          </div>
          <button className="relative inline-flex h-9 w-9 items-center justify-center rounded-sm border border-input bg-card hover:bg-secondary">
            <Bell className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
          </button>
          <div className="ml-1 flex h-9 items-center gap-2 rounded-sm border border-input bg-card px-3">
            <div className="h-6 w-6 rounded-full bg-gradient-seal text-center text-[11px] font-600 leading-6 text-accent-foreground">
              RM
            </div>
            <div className="hidden text-xs leading-tight md:block">
              <div className="font-500">R. Menon</div>
              <div className="text-muted-foreground">Sr. Legal Officer</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
