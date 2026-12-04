import { useState, type FormEvent, type ReactNode } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { daysUntilFinal } from "../lib/utils";
import { Input } from "./ui";

const LINKS = [
  ["/", "Roadmap"],
  ["/practice", "Practice"],
  ["/info", "Exam info"],
  ["/library?kind=slide", "Slides"],
  ["/library?kind=hw", "Homework"],
  ["/library?kind=lab", "Labs"],
  ["/exams", "Exams"],
  ["/drills", "Tracing drills"],
  ["/library?kind=note", "Notes"],
  ["/library?kind=page", "Course pages"],
  ["/recordings", "Recordings"],
  ["/library", "All files"],
];

export function Shell({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
    setOpen(false);
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-card/90">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
          <button type="button" className="md:hidden" aria-label="Open menu" onClick={() => setOpen((value) => !value)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <NavLink to="/" className="font-serif text-xl leading-none" onClick={() => setOpen(false)}>
            CSCI 102 final desk
          </NavLink>
          <p className="hidden text-sm text-ink/60 lg:block">{daysUntilFinal()} · Sat Dec 12, 11:00 a.m. PT · THH 101</p>
          <form onSubmit={submit} className="ml-auto flex w-full min-w-[16rem] flex-1 gap-2 sm:max-w-sm">
            <label className="sr-only" htmlFor="site-search">
              Search slides, exams, homework, and notes
            </label>
            <Input
              id="site-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search slides, exams, code…"
            />
          </form>
        </div>
      </header>
      <div className="mx-auto flex max-w-6xl gap-8 px-4 py-6">
        <nav className={`${open ? "block" : "hidden"} w-full shrink-0 md:block md:w-48`}>
          <ul className="space-y-1">
            {LINKS.map(([to, label]) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-md px-2 py-1.5 text-sm ${isActive ? "bg-cardinal/10 font-semibold text-cardinal" : "text-ink/80 hover:bg-ink/[0.04]"}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
      <footer className="border-t border-line px-4 py-6 text-center text-xs text-ink/50">
        Personal copy for CSCI 102, Fall 2026. These slides and exams are course material. Do not publish this site.
      </footer>
    </div>
  );
}
