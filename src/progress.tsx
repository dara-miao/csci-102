import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const KEY = "cs102-study-progress";

type Progress = {
  on: (id: string) => boolean;
  toggle: (id: string) => void;
  count: (ids: string[]) => number;
};

const ProgressContext = createContext<Progress | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [marks, setMarks] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(marks));
  }, [marks]);

  const value: Progress = {
    on: (id) => Boolean(marks[id]),
    toggle: (id) => setMarks((current) => ({ ...current, [id]: !current[id] })),
    count: (ids) => ids.filter((id) => marks[id]).length,
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const value = useContext(ProgressContext);
  if (!value) throw new Error("Progress is missing");
  return value;
}
