import { useEffect, useState } from "react";
import { QUESTIONS, questionsForTopic } from "./bank";

export type Attempt = {
  correct: boolean;
  attempts: number;
  hints: number;
  at: number;
};

type Store = {
  byId: Record<string, Attempt>;
  streak: number;
  best: number;
};

const KEY = "cs102-practice";
const empty: Store = { byId: {}, streak: 0, best: 0 };

function load(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Store;
    return { byId: parsed.byId || {}, streak: parsed.streak || 0, best: parsed.best || 0 };
  } catch {
    return empty;
  }
}

export function usePractice() {
  const [store, setStore] = useState<Store>(empty);
  useEffect(() => setStore(load()), []);

  function save(next: Store) {
    localStorage.setItem(KEY, JSON.stringify(next));
    setStore(next);
  }

  function record(id: string, correct: boolean, hints: number) {
    const prev = store.byId[id];
    const streak = correct ? store.streak + 1 : 0;
    save({
      streak,
      best: Math.max(store.best, streak),
      byId: {
        ...store.byId,
        [id]: {
          correct: Boolean(prev?.correct || correct),
          attempts: (prev?.attempts || 0) + 1,
          hints: Math.max(prev?.hints || 0, hints),
          at: Date.now(),
        },
      },
    });
  }

  function mastery(topic: string) {
    const items = questionsForTopic(topic);
    const known = items.filter((item) => store.byId[item.id]?.correct).length;
    return { known, total: items.length, pct: items.length ? Math.round((known / items.length) * 100) : 0 };
  }

  const known = QUESTIONS.filter((item) => store.byId[item.id]?.correct).length;
  return { store, record, mastery, known, total: QUESTIONS.length };
}
