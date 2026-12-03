import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Catalog, Doc, Exam, Homework, Lab, Question, Unit } from "./types";

type Store = {
  catalog: Catalog | null;
  error: string;
  doc: (id: string) => Doc | undefined;
  unit: (id: string) => Unit | undefined;
  hw: (id: string) => Homework | undefined;
  lab: (id: string) => Lab | undefined;
  question: (id: string) => Question | undefined;
  exam: (id: string) => Exam | undefined;
};

const CatalogContext = createContext<Store | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const url = `${import.meta.env.BASE_URL}data/catalog.json`;
    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`Catalog request failed (${response.status})`);
        return response.json() as Promise<Catalog>;
      })
      .then(setCatalog)
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load the catalog."));
  }, []);

  const docs = new Map(catalog?.docs.map((item) => [item.id, item]));
  const units = new Map(catalog?.units.map((item) => [item.id, item]));
  const homework = new Map(catalog?.homework.map((item) => [item.id, item]));
  const labs = new Map(catalog?.labs.map((item) => [item.id, item]));
  const questions = new Map(catalog?.questions.map((item) => [item.id, item]));
  const exams = new Map(catalog?.exams.map((item) => [item.id, item]));

  const value: Store = {
    catalog,
    error,
    doc: (id) => docs.get(id),
    unit: (id) => units.get(id),
    hw: (id) => homework.get(id),
    lab: (id) => labs.get(id),
    question: (id) => questions.get(id),
    exam: (id) => exams.get(id),
  };

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const value = useContext(CatalogContext);
  if (!value) throw new Error("Catalog is missing");
  return value;
}
