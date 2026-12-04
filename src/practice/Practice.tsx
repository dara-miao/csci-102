import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { EXAM_IDS, TOPICS, questionById, questionsForTopic, type PracticeQuestion } from "./bank";
import { CppIde } from "./Ide";
import { usePractice } from "./progress";
import { normalizeOutput, runMany } from "./runner";
import { Badge, Button } from "../components/ui";

const SAMPLE = `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
  string name;
  cin >> name;
  vector<int> nums{2, 4, 6};
  int sum = 0;
  for (int n : nums) sum += n;
  cout << name << " " << sum << endl;
  return 0;
}
`;

function difficulty(level: 1 | 2 | 3) {
  return level === 1 ? "Easy" : level === 2 ? "Medium" : "Hard";
}

function answersMatch(question: PracticeQuestion, given: string) {
  const norm = (value: string) => value.replace(/\s+/g, " ").trim().toLowerCase();
  const wanted = [question.answer || "", ...(question.accepts || [])].map(norm);
  return wanted.includes(norm(given));
}

export function PracticeHome() {
  const practice = usePractice();
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cardinal">Practice</p>
      <h1 className="mt-1 font-serif text-4xl">Work the final, one skill at a time</h1>
      <p className="mt-3 max-w-3xl text-ink/80">
        Original questions in the style of the lectures, labs, and past papers. Coding answers are compiled in your browser. Hints open one at a time. The explanation waits until you attempt it.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        <Badge tone="focus">{practice.known} of {practice.total} mastered</Badge>
        <span>Streak {practice.store.streak}</span>
        <span className="text-ink/50">Best {practice.store.best}</span>
        <Link className="font-semibold text-cardinal" to="/practice/exam">75-minute practice exam</Link>
        <Link className="font-semibold text-cardinal" to="/practice/sandbox">Open the editor</Link>
      </div>
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {TOPICS.map((topic) => {
          const score = practice.mastery(topic.id);
          return (
            <Link key={topic.id} to={`/practice/topic/${topic.id}`} className="rounded-lg border border-line bg-card p-4 hover:border-cardinal/40">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-serif text-xl">{topic.title}</h2>
                <span className="text-sm text-ink/60">{score.known}/{score.total}</span>
              </div>
              <p className="text-xs text-ink/50">{topic.lecture}</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-line">
                <div className="h-full bg-cardinal" style={{ width: `${score.pct}%` }} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function PracticeSandbox() {
  const [code, setCode] = useState(SAMPLE);
  return (
    <div>
      <Link className="text-sm font-semibold text-cardinal" to="/practice">Practice</Link>
      <h1 className="mt-2 font-serif text-4xl">C++ editor</h1>
      <p className="mt-2 max-w-3xl text-sm text-ink/70">
        Clang runs in this tab and compiles to WebAssembly. The first Run downloads the compiler. iostream, string, vector, arrays, structs, classes, pointers, new/delete, and recursion are in scope. Exceptions are off. File streams can use the in-memory folder rooted at /.
      </p>
      <div className="mt-4">
        <CppIde code={code} onChange={setCode} initialStdin="Ada" />
      </div>
    </div>
  );
}

export function TopicPractice() {
  const { topic } = useParams();
  const meta = TOPICS.find((item) => item.id === topic);
  const practice = usePractice();
  if (!meta) return <p>That topic is not in the practice set.</p>;
  const items = questionsForTopic(meta.id);
  return (
    <div>
      <Link className="text-sm font-semibold text-cardinal" to="/practice">Practice</Link>
      <h1 className="mt-2 font-serif text-4xl">{meta.title}</h1>
      <p className="mt-1 text-sm text-ink/60">{meta.lecture}. <Link className="text-cardinal" to={`/unit/${meta.id}`}>Open the lecture unit</Link></p>
      <ul className="mt-4 space-y-2">
        {items.map((item) => {
          const done = practice.store.byId[item.id]?.correct;
          return (
            <li key={item.id}>
              <Link className="font-semibold text-cardinal" to={`/practice/q/${item.id}`}>{item.title}</Link>
              <span className="ml-2 text-xs text-ink/50">{item.kind} · {difficulty(item.difficulty)}{done ? " · mastered" : ""}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function QuestionPractice() {
  const { id } = useParams();
  const question = id ? questionById(id) : undefined;
  if (!question) return <p>That question is not in the bank.</p>;
  return <QuestionCard question={question} />;
}

function QuestionCard({ question, onResult }: { question: PracticeQuestion; onResult?: (correct: boolean) => void }) {
  const practice = usePractice();
  const [hints, setHints] = useState(0);
  const [given, setGiven] = useState("");
  const [code, setCode] = useState(question.starter || "");
  const [status, setStatus] = useState("");
  const [tried, setTried] = useState(Boolean(practice.store.byId[question.id]));
  const [grading, setGrading] = useState(false);
  const meta = TOPICS.find((item) => item.id === question.topic);

  async function gradeCode() {
    if (!question.tests) return;
    setGrading(true);
    setStatus("Compiling…");
    const results = await runMany(code, question.tests.map((test) => test.stdin));
    const failed = results.findIndex((result, index) => normalizeOutput(result.stdout) !== normalizeOutput(question.tests?.[index].stdout || "") || result.exitCode !== 0);
    const correct = failed < 0;
    setTried(true);
    practice.record(question.id, correct, hints);
    onResult?.(correct);
    setStatus(correct ? `Passed ${results.length} hidden tests.` : `Test ${failed + 1} did not pass.${results[failed]?.stderr ? ` ${results[failed].stderr.slice(0, 280)}` : ""}`);
    setGrading(false);
  }

  function gradeText() {
    const correct = answersMatch(question, given);
    setTried(true);
    practice.record(question.id, correct, hints);
    onResult?.(correct);
    setStatus(correct ? "Correct." : "Not yet.");
  }

  return (
    <article className="rounded-lg border border-line bg-card p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/50">{meta?.title} · {difficulty(question.difficulty)} · {question.kind}</p>
      <h2 className="mt-1 font-serif text-2xl">{question.title}</h2>
      <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed">{question.prompt}</pre>
      {question.kind === "mc" ? (
        <div className="mt-3 space-y-2">
          {question.choices?.map((choice) => (
            <label key={choice} className="flex items-start gap-2 text-sm">
              <input type="radio" name={question.id} checked={given === choice} onChange={() => setGiven(choice)} />
              <span>{choice}</span>
            </label>
          ))}
        </div>
      ) : null}
      {question.kind === "fill" || question.kind === "trace" ? (
        <textarea value={given} onChange={(event) => setGiven(event.target.value)} className="mt-3 h-24 w-full rounded-md border border-line p-2 font-mono text-sm" placeholder={question.kind === "trace" ? "What is printed" : "Your answer"} spellCheck={false} />
      ) : null}
      {question.kind === "code" ? (
        <div className="mt-3">
          <CppIde code={code} onChange={setCode} initialStdin={question.stdin || ""} />
        </div>
      ) : null}
      <div className="mt-3 flex flex-wrap gap-2">
        {question.kind === "code" ? (
          <Button type="button" onClick={gradeCode} disabled={grading}>{grading ? "Grading…" : "Grade hidden tests"}</Button>
        ) : (
          <Button type="button" onClick={gradeText}>Check</Button>
        )}
        {hints < question.hints.length ? (
          <Button type="button" variant="outline" onClick={() => setHints((value) => value + 1)}>Hint {hints + 1} of {question.hints.length}</Button>
        ) : null}
        {meta ? <Link className="self-center text-sm font-semibold text-cardinal" to={`/unit/${meta.id}`}>Related slides</Link> : null}
      </div>
      {hints > 0 ? (
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-ink/80">
          {question.hints.slice(0, hints).map((hint) => <li key={hint}>{hint}</li>)}
        </ol>
      ) : null}
      {status ? <p className="mt-3 text-sm font-semibold">{status}</p> : null}
      {tried ? <p className="mt-2 text-sm leading-relaxed text-ink/80">{question.explanation}</p> : null}
    </article>
  );
}

export function PracticeExam() {
  const items = useMemo(() => EXAM_IDS.map((id) => questionById(id)).filter((item): item is PracticeQuestion => Boolean(item)), []);
  const [started, setStarted] = useState(() => Number(sessionStorage.getItem("cs102-exam-start") || "0"));
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));
  const [now, setNow] = useState(Date.now());
  const limit = 75 * 60 * 1000;

  function begin() {
    const stamp = Date.now();
    sessionStorage.setItem("cs102-exam-start", String(stamp));
    setStarted(stamp);
  }

  useEffect(() => {
    if (!started) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [started]);

  if (!started) {
    return (
      <div>
        <Link className="text-sm font-semibold text-cardinal" to="/practice">Practice</Link>
        <h1 className="mt-2 font-serif text-4xl">Practice exam</h1>
        <p className="mt-3 max-w-3xl text-ink/80">Seventeen original questions, 75 minutes, mixed like the final: short tracing and concepts, then one coding question. Explanations stay hidden until you answer each one.</p>
        <Button type="button" className="mt-4" onClick={begin}>Start</Button>
      </div>
    );
  }

  const left = Math.max(0, limit - (now - started));
  const minutes = Math.floor(left / 60000);
  const seconds = Math.floor((left % 60000) / 1000);
  const question = items[index];
  const finished = done.every(Boolean) || left === 0;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-serif text-3xl">Practice exam</h1>
        <p className="font-mono text-sm">{minutes}:{String(seconds).padStart(2, "0")} left · {correct} correct</p>
      </div>
      {finished ? (
        <p className="rounded-lg border border-line bg-card p-4 text-lg">{correct} of {items.length} correct.</p>
      ) : question ? (
        <>
          <QuestionCard question={question} onResult={(ok) => {
            if (done[index]) return;
            setDone((flags) => flags.map((flag, at) => at === index ? true : flag));
            if (ok) setCorrect((value) => value + 1);
          }} />
          <div className="mt-3 flex gap-2">
            <Button type="button" variant="outline" disabled={index === 0} onClick={() => setIndex((value) => value - 1)}>Previous</Button>
            <Button type="button" variant="outline" disabled={index === items.length - 1} onClick={() => setIndex((value) => value + 1)}>Next</Button>
          </div>
        </>
      ) : null}
    </div>
  );
}
