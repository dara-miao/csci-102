import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useCatalog } from "./catalog";
import { useProgress } from "./progress";
import { Badge, Button, Checkbox, Input } from "./components/ui";
import { CodeView, MarkdownView, PdfView, prepareMarkdown } from "./components/viewers";
import { contentUrl, docHref, kindLabel, openDoc, searchCatalog } from "./lib/utils";
import type { Doc, Question, Unit } from "./types";

function Check({ id, children }: { id: string; children: string }) {
  const progress = useProgress();
  return (
    <label className="flex items-start gap-2 text-sm leading-snug">
      <Checkbox checked={progress.on(id)} onCheckedChange={() => progress.toggle(id)} />
      <span>{children}</span>
    </label>
  );
}

function progressIds(unit: Unit) {
  return [
    `unit:${unit.id}`,
    ...unit.slideIds.map((id) => `doc:${id}`),
    ...unit.hwIds.map((id) => `hw:${id}`),
    ...unit.labIds.map((id) => `lab:${id}`),
    ...unit.noteIds.map((id) => `doc:${id}`),
    ...unit.questionIds.map((id) => `q:${id}`),
  ];
}

export function Roadmap() {
  const { catalog } = useCatalog();
  const progress = useProgress();
  if (!catalog) return null;
  const focus = catalog.units.filter((unit) => unit.focus).sort((a, b) => (a.focusRank || 0) - (b.focusRank || 0));
  const earlier = catalog.units.filter((unit) => !unit.focus).sort((a, b) => a.order - b.order);
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cardinal">Fall 2026 · Mark Redekopp</p>
      <h1 className="mt-2 max-w-3xl font-serif text-4xl leading-tight">Saturday, December 12, 11:00 a.m. Pacific. THH 101. 75 minutes.</h1>
      <p className="mt-3 max-w-3xl text-lg text-ink/80">{catalog.final.format}</p>
      <p className="mt-4 max-w-3xl border-l-4 border-cardinal pl-3 text-ink/80">
        Cumulative, but study strings, nested loops, arrays, and functions first. Lecture 25 is bubble sort, selection sort, and linear versus quadratic.
      </p>
      <Section title="Practice">
        <p className="max-w-3xl text-sm text-ink/75">
          A question bank and an in-browser C++ editor. Mastery is saved in this browser.
        </p>
        <Link className="mt-2 inline-block font-semibold text-cardinal" to="/practice">Open practice</Link>
      </Section>
      <Section title="Study these first">
        <div className="grid gap-3 md:grid-cols-2">
          {focus.map((unit) => (
            <UnitCard key={unit.id} unit={unit} done={progress.count(progressIds(unit))} total={progressIds(unit).length} />
          ))}
        </div>
      </Section>
      <Section title="Exam prep">
        <p className="mb-3 max-w-3xl text-sm text-ink/70">
          Midterm review and the final review lab. These are not tied to one topic unit.
        </p>
        <div className="space-y-3">
          {catalog.examPrepLabIds.map((id) => (
            <LabCard key={id} id={id} />
          ))}
        </div>
      </Section>
      <Section title="Earlier units, still on the final">
        <div className="grid gap-3 md:grid-cols-3">
          {earlier.map((unit) => (
            <UnitCard key={unit.id} unit={unit} done={progress.count(progressIds(unit))} total={progressIds(unit).length} />
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-3 font-serif text-2xl">{title}</h2>
      {children}
    </section>
  );
}

function UnitCard({ unit, done, total }: { unit: Unit; done: number; total: number }) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <Link to={`/unit/${unit.id}`} className="block rounded-lg border border-line bg-card p-4 hover:border-cardinal/40">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-serif text-xl">{unit.title}</h3>
        {unit.focus ? <Badge tone="focus">Final focus</Badge> : null}
      </div>
      <p className="mt-1 text-sm text-ink/60">{unit.lectures}</p>
      <p className="mt-2 text-sm text-ink/80">{unit.blurb}</p>
      <p className="mt-3 text-xs text-ink/50">
        {unit.slideIds.length} slide decks · {unit.hwIds.length} homework · {unit.labIds.length} lab{unit.labIds.length === 1 ? "" : "s"} · {unit.questionIds.length} exam pages · {unit.noteIds.length} notes
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
        <div className="h-full bg-cardinal" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1 text-xs text-ink/50">{done} of {total} checked</p>
    </Link>
  );
}

function LabCard({ id }: { id: string }) {
  const { lab, doc } = useCatalog();
  const item = lab(id);
  if (!item) return null;
  const files = item.codeIds.map((codeId) => doc(codeId)).filter((code): code is Doc => Boolean(code));
  const exercises = files.filter((code) => !code.solution);
  const solutions = files.filter((code) => code.solution);
  return (
    <article className="rounded-lg border border-line bg-card p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-serif text-xl">{item.title}</h3>
          <p className="mt-1 text-sm text-ink/70">{item.blurb}</p>
        </div>
        <Check id={`lab:${id}`}>Reviewed</Check>
      </div>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
        {item.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap gap-2">
        <Link to={docHref(item.guideId)} className="text-sm font-semibold text-cardinal">
          Guide
        </Link>
        {exercises.map((code) => (
          <Link key={code.id} to={docHref(code.id)} className="text-sm text-cardinal">
            {code.title}
          </Link>
        ))}
      </div>
      {solutions.length ? (
        <details className="mt-3">
          <summary className="cursor-pointer text-sm text-ink/60">Solution files</summary>
          <div className="mt-2 flex flex-wrap gap-2">
            {solutions.map((code) => (
              <Link key={code.id} to={docHref(code.id)} className="text-sm text-ink/60">
                {code.title}
              </Link>
            ))}
          </div>
        </details>
      ) : null}
    </article>
  );
}

export function UnitPage() {
  const { id } = useParams();
  const { catalog, unit, doc, hw, question, exam } = useCatalog();
  const found = id ? unit(id) : undefined;
  if (!catalog || !found) return <p>That unit is not in the map.</p>;
  const questions = found.questionIds.map((qid) => question(qid)).filter((item): item is Question => Boolean(item));
  const byExam = new Map<string, Question[]>();
  for (const item of questions) {
    const list = byExam.get(item.examId) || [];
    list.push(item);
    byExam.set(item.examId, list);
  }
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">{found.lectures}</p>
      <div className="mt-1 flex flex-wrap items-center gap-2">
        <h1 className="font-serif text-4xl">{found.title}</h1>
        {found.focus ? <Badge tone="focus">Final focus</Badge> : <Badge>Cumulative</Badge>}
      </div>
      <p className="mt-3 max-w-3xl text-lg text-ink/80">{found.blurb}</p>
      <p className="mt-2 text-sm">
        <Link className="font-semibold text-cardinal" to={`/practice/topic/${found.id}`}>Practice this unit</Link>
      </p>
      <div className="mt-4">
        <Check id={`unit:${found.id}`}>I have reviewed this unit</Check>
      </div>

      <Section title="Lecture slides">
        <ul className="space-y-2">
          {found.slideIds.map((docId) => {
            const slide = doc(docId);
            if (!slide) return null;
            return (
              <li key={docId} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-line bg-card px-3 py-2">
                <Check id={`doc:${docId}`}>{slide.title}</Check>
                <Link className="text-sm font-semibold text-cardinal" to={docHref(docId, 1)}>
                  Open
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="Fall 2026 Codio homework">
        <div className="space-y-3">
          {found.hwIds.map((hwId) => {
            const item = hw(hwId);
            if (!item) return null;
            return (
              <article key={hwId} className="rounded-lg border border-line bg-card p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl">{item.title}</h3>
                    <p className="mt-1 text-sm text-ink/70">{item.blurb}</p>
                  </div>
                  <Check id={`hw:${hwId}`}>Reviewed</Check>
                </div>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
                  {item.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link to={docHref(item.guideId)} className="text-sm font-semibold text-cardinal">
                    Guide
                  </Link>
                  {item.codeIds.map((codeId) => {
                    const code = doc(codeId);
                    return code ? (
                      <Link key={codeId} to={docHref(codeId)} className="text-sm text-cardinal">
                        {code.title}
                      </Link>
                    ) : null;
                  })}
                  {item.altGuideId ? (
                    <Link to={docHref(item.altGuideId)} className="text-sm text-ink/60">
                      Second Codio copy
                    </Link>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {found.labIds.length ? (
        <Section title="Codio labs">
          <div className="space-y-3">
            {found.labIds.map((labId) => (
              <LabCard key={labId} id={labId} />
            ))}
          </div>
        </Section>
      ) : null}

      <Section title="Past-exam pages">
        {questions.length === 0 ? (
          <p className="text-sm text-ink/70">
            No exam page in this archive mentions bubble sort, selection sort, or quadratic versus linear. Lecture 25 is the source. Practice HW8 only asks you to order a leaderboard.
          </p>
        ) : (
          <div className="space-y-3">
            {[...byExam.entries()].map(([examId, items]) => {
              const meta = exam(examId);
              return (
                <details key={examId} className="rounded-lg border border-line bg-card px-4 py-3" open={items.length < 8}>
                  <summary className="cursor-pointer font-semibold">
                    {meta ? `${meta.semester} · ${meta.title}` : examId}
                    <span className="ml-2 font-normal text-ink/50">{items.length} pages</span>
                  </summary>
                  <ul className="mt-3 space-y-3">
                    {items.map((item) => (
                      <QuestionRow key={item.id} item={item} />
                    ))}
                  </ul>
                </details>
              );
            })}
          </div>
        )}
      </Section>

      {found.legacyHwIds.length ? (
        <Section title="Older semester, extra practice">
          <ul className="space-y-2">
            {found.legacyHwIds.map((hwId) => {
              const item = hw(hwId);
              if (!item) return null;
              return (
                <li key={hwId}>
                  <Link className="font-semibold text-cardinal" to={docHref(item.guideId)}>
                    {item.title}
                  </Link>
                  <p className="text-sm text-ink/60">{item.blurb}</p>
                </li>
              );
            })}
          </ul>
        </Section>
      ) : null}

      <Section title="Your notes">
        {found.noteIds.length === 0 ? (
          <p className="text-sm text-ink/60">None of the four saved notes are tagged to this unit.</p>
        ) : (
          <ul className="space-y-2">
            {found.noteIds.map((docId) => {
              const note = doc(docId);
              if (!note) return null;
              return (
                <li key={docId} className="flex items-center justify-between gap-2">
                  <Check id={`doc:${docId}`}>{note.title}</Check>
                  <Link className="text-sm font-semibold text-cardinal" to={docHref(docId)}>
                    Open
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </Section>
    </div>
  );
}

function QuestionRow({ item }: { item: Question }) {
  return (
    <li className="border-t border-line pt-3">
      <div className="flex flex-wrap items-center gap-2">
        <Check id={`q:${item.id}`}>{item.label}</Check>
        {item.tracing ? <Badge tone="note">Tracing</Badge> : null}
        {item.redacted ? <Badge tone="warn">Program redacted</Badge> : null}
        {item.solution ? <Badge>Solution file</Badge> : null}
      </div>
      <p className="mt-1 text-sm text-ink/70">{item.excerpt}</p>
      <Link className="mt-1 inline-block text-sm font-semibold text-cardinal" to={docHref(item.docId, item.page, item.anchor || undefined)}>
        Open source page {item.page}
      </Link>
    </li>
  );
}

export function DocPage() {
  const { id } = useParams();
  const { doc } = useCatalog();
  const [params, setParams] = useSearchParams();
  const found = id ? doc(id) : undefined;
  const page = Math.max(1, Number(params.get("page") || "1") || 1);
  const section = params.get("section") || "";
  const query = params.get("q") || "";
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!found || found.file.endsWith(".pdf") || found.kind === "html") return;
    setLoading(true);
    setError("");
    fetch(contentUrl(found.file))
      .then((response) => {
        if (!response.ok) throw new Error(`Could not read ${found.file}`);
        return response.text();
      })
      .then((body) => setText(found.kind === "guide" || found.kind === "lab" ? prepareMarkdown(body, found.kind) : body))
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not read this file."))
      .finally(() => setLoading(false));
  }, [found]);

  if (!found) return <p>That file is not in the index.</p>;

  function setPage(next: number) {
    const copy = new URLSearchParams(params);
    copy.set("page", String(next));
    setParams(copy, { replace: true });
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/50">{kindLabel(found.kind)}</p>
          <h1 className="font-serif text-3xl">{found.title}</h1>
          {found.stale ? <p className="mt-1 text-sm text-gold">This is the Fall 2024 syllabus still linked from the old docs path. Use the Fall 2026 syllabus.</p> : null}
          {found.legacy ? <p className="mt-1 text-sm text-ink/60">Older semester, extra practice. Not the Fall 2026 Codio assignment.</p> : null}
        </div>
        <a href={contentUrl(found.download)} download>
          <Button type="button" variant="outline">Download</Button>
        </a>
      </div>
      {query ? (
        <p className="mb-4 rounded-md border border-line bg-card px-3 py-2 text-sm">
          Search hit for <span className="font-semibold">{query}</span>. This is the source page, not a rewritten question.
        </p>
      ) : null}
      {error ? <p className="text-sm text-cardinal">{error}</p> : null}
      {loading ? <p className="text-sm text-ink/60">Loading…</p> : null}
      {found.file.endsWith(".pdf") ? <PdfView file={found.file} page={page} onPage={(next) => setPage(next)} /> : null}
      {found.kind === "html" ? (
        <iframe title={found.title} sandbox="" src={contentUrl(found.file)} className="h-[75vh] w-full rounded-md border border-line bg-white" />
      ) : null}
      {found.kind === "code" && text ? <CodeView text={text} file={found.file} /> : null}
      {(found.kind === "guide" || found.kind === "lab" || found.kind === "page" || found.kind === "note" || found.kind === "exam") && !found.file.endsWith(".pdf") && text ? (
        <MarkdownView text={text} section={section} />
      ) : null}
      {found.kind === "csv" && text ? <pre className="overflow-auto whitespace-pre-wrap rounded-md border border-line bg-card p-3 text-sm">{text}</pre> : null}
    </div>
  );
}

export function ExamsPage() {
  const { catalog, question, unit, doc } = useCatalog();
  if (!catalog) return null;
  const semesters = [...catalog.exams].sort((a, b) => a.semesterOrder - b.semesterOrder || a.title.localeCompare(b.title));
  const groups: { semester: string; items: typeof semesters }[] = [];
  for (const item of semesters) {
    const last = groups[groups.length - 1];
    if (!last || last.semester !== item.semester) groups.push({ semester: item.semester, items: [item] });
    else last.items.push(item);
  }
  return (
    <div>
      <h1 className="font-serif text-4xl">Past exams</h1>
      <p className="mt-2 max-w-3xl text-ink/75">
        Start with the three sample finals. Each one has the official PDF, the Gradescope question print, and the skeleton .cpp files. Solution keys are separate. Other pages are grouped from the file’s own text.
      </p>
      {groups.map((group) => (
        <section key={group.semester} className="mt-8">
          <h2 className="font-serif text-2xl">{group.semester}</h2>
          <div className="mt-3 space-y-4">
            {group.items.map((item) => (
              <article key={item.id} className="rounded-lg border border-line bg-card p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-xl">{item.title}</h3>
                  {item.priority ? <Badge tone="focus">Final practice</Badge> : null}
                  {item.solution ? <Badge>Solutions</Badge> : <Badge tone="note">Exam</Badge>}
                </div>
                <p className="mt-1 text-sm text-ink/70">{item.note}</p>
                <Link className="mt-2 inline-block text-sm font-semibold text-cardinal" to={docHref(item.docId, 1)}>
                  Open the file
                </Link>
                {item.relatedDocIds.length ? (
                  <div className="mt-2 flex flex-wrap gap-3 text-sm">
                    {item.relatedDocIds.map((docId) => {
                      const related = doc(docId);
                      if (!related) return null;
                      return (
                        <Link key={docId} className="text-cardinal" to={docHref(docId, 1)}>
                          {related.kind === "code" ? related.title : "Gradescope question text"}
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
                <ul className="mt-3 space-y-2">
                  {item.questionIds.map((qid) => {
                    const q = question(qid);
                    if (!q) return null;
                    return (
                      <li key={qid} className="text-sm">
                        <Link className="font-semibold text-cardinal" to={docHref(q.docId, q.page, q.anchor || undefined)}>
                          {q.label}
                        </Link>
                        <span className="text-ink/60"> · </span>
                        {q.units.length ? (
                          q.units.map((id) => (
                            <Link key={id} className="mr-2 text-ink/70 underline decoration-ink/20" to={`/unit/${id}`}>
                              {unit(id)?.title || id}
                            </Link>
                          ))
                        ) : (
                          <span className="text-ink/50">no unit keyword on this page</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function DrillsPage() {
  const { catalog, question, exam, unit } = useCatalog();
  const [params, setParams] = useSearchParams();
  const filter = params.get("unit") || "";
  if (!catalog) return null;
  const drills = catalog.drills
    .map((id) => question(id))
    .filter((item): item is Question => Boolean(item))
    .filter((item) => !filter || item.units.includes(filter));
  return (
    <div>
      <h1 className="font-serif text-4xl">Tracing drills</h1>
      <p className="mt-2 max-w-3xl text-ink/75">
        These are pages whose own text asks you to trace or predict output. The excerpt is copied from that page. Nothing here is a question I wrote, and there is no answer key beside it.
      </p>
      <label className="mt-4 flex items-center gap-2 text-sm">
        Unit
        <select
          className="h-9 rounded-md border border-ink/15 bg-card px-2"
          value={filter}
          onChange={(event) => {
            const next = new URLSearchParams(params);
            if (event.target.value) next.set("unit", event.target.value);
            else next.delete("unit");
            setParams(next);
          }}
        >
          <option value="">All</option>
          {catalog.units.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title}
            </option>
          ))}
        </select>
      </label>
      {drills.length === 0 ? <p className="mt-6 text-sm">No tracing page in this archive matched that filter.</p> : null}
      <ul className="mt-4 space-y-4">
        {drills.map((item) => {
          const meta = exam(item.examId);
          return (
            <li key={item.id} className="rounded-lg border border-line bg-card p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                {meta ? `${meta.semester} · ${meta.title}` : item.examId} · page {item.page}
              </p>
              <h2 className="mt-1 font-serif text-xl">{item.label}</h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {item.units.map((id) => (
                  <Link key={id} to={`/unit/${id}`}>
                    <Badge tone="focus">{unit(id)?.title || id}</Badge>
                  </Link>
                ))}
                {item.redacted ? <Badge tone="warn">Program text was removed in this file</Badge> : null}
                {item.solution ? <Badge>From a solution file</Badge> : null}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">{item.excerpt}</p>
              <Link className="mt-3 inline-block text-sm font-semibold text-cardinal" to={docHref(item.docId, item.page, item.anchor || undefined)}>
                Open the source page
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function InfoPage() {
  const { catalog, doc } = useCatalog();
  if (!catalog) return null;
  const pages = ["pages/final-info.md", "pages/mt1-info.md", "pages/mt2-info.md"]
    .map((file) => catalog.docs.find((item) => item.file === file))
    .filter((item): item is Doc => Boolean(item));
  const gradescopeInfo = ["gradescope/MT1_Info_Page.html", "gradescope/MT2_Info_Page.html"]
    .map((file) => catalog.docs.find((item) => item.file === file))
    .filter((item): item is Doc => Boolean(item));
  const syllabus = catalog.docs.find((item) => item.file.endsWith("CS102Syllabus.pdf"));
  return (
    <div>
      <h1 className="font-serif text-4xl">Exam info</h1>
      <dl className="mt-4 grid gap-3 sm:grid-cols-3">
        <Fact label="Final" value={catalog.final.when} />
        <Fact label="Room" value={catalog.final.where} />
        <Fact label="Length" value={`${catalog.final.minutes} minutes, on paper`} />
      </dl>
      <section className="mt-6 rounded-lg border border-line bg-card p-4">
        <h2 className="font-serif text-2xl">Syllabus grading</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink/80">{catalog.gradingExcerpt || "The grading page did not yield text."}</p>
        {syllabus ? (
          <Link className="mt-3 inline-block text-sm font-semibold text-cardinal" to={docHref(syllabus.id, 7)}>
            Open Fall 2026 syllabus, page 7
          </Link>
        ) : null}
        <p className="mt-2 text-xs text-ink/50">The weight table is a layout the text extractor only partly read. Use the PDF page for the real grid.</p>
      </section>
      {gradescopeInfo.length ? (
        <section className="mt-6">
          <h2 className="font-serif text-2xl">Gradescope info pages</h2>
          <ul className="mt-2 space-y-1">
            {gradescopeInfo.map((item) => (
              <li key={item.id}>
                <Link className="font-semibold text-cardinal" to={docHref(item.id)}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {pages.map((item) => (
        <InfoDoc key={item.id} docId={item.id} />
      ))}
      <section className="mt-8">
        <h2 className="font-serif text-2xl">What this archive does not have</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink/75">
          {catalog.gaps
            .filter((gap) => !gap.startsWith("No unit keyword"))
            .map((gap) => (
              <li key={gap}>{gap}</li>
            ))}
        </ul>
      </section>
      {doc("pages-final-info") ? null : null}
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-card p-3">
      <dt className="text-xs font-semibold uppercase tracking-wide text-ink/50">{label}</dt>
      <dd className="mt-1 text-sm">{value}</dd>
    </div>
  );
}

function InfoDoc({ docId }: { docId: string }) {
  const { doc } = useCatalog();
  const found = doc(docId);
  const [text, setText] = useState("");
  useEffect(() => {
    if (!found) return;
    fetch(contentUrl(found.file))
      .then((response) => response.text())
      .then(setText)
      .catch(() => setText(""));
  }, [found]);
  if (!found) return null;
  return (
    <section className="mt-8 border-t border-line pt-6">
      <MarkdownView text={text} />
    </section>
  );
}

export function SearchPage() {
  const { catalog } = useCatalog();
  const [params] = useSearchParams();
  const query = params.get("q") || "";
  const hits = useMemo(() => (catalog && query ? searchCatalog(catalog, query) : []), [catalog, query]);
  if (!catalog) return null;
  return (
    <div>
      <h1 className="font-serif text-4xl">Search</h1>
      <p className="mt-2 text-ink/70">
        {query ? `${hits.length} hit${hits.length === 1 ? "" : "s"} for “${query}”.` : "Type a word in the box above."}
      </p>
      {query && hits.length === 0 ? <p className="mt-6 text-sm">Nothing in the indexed text matched. Image-only slides may not have extractable words.</p> : null}
      <ul className="mt-4 space-y-3">
        {hits.map((hit) => (
          <li key={`${hit.doc.id}-${hit.page}-${hit.anchor}`}>
            <Link
              to={hit.doc.file.endsWith(".pdf") ? docHref(hit.doc.id, hit.page, undefined, query) : openDoc(hit.doc, { n: hit.page, anchor: hit.anchor, text: "" }, query)}
              className="block rounded-lg border border-line bg-card p-3 hover:border-cardinal/40"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                {kindLabel(hit.doc.kind)} · {hit.doc.file.endsWith(".pdf") ? `page ${hit.page}` : hit.anchor || `section ${hit.page}`}
              </p>
              <h2 className="font-serif text-xl">{hit.doc.title}</h2>
              <p className="mt-1 text-sm text-ink/75">{hit.snippet}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LibraryPage() {
  const { catalog } = useCatalog();
  const [params] = useSearchParams();
  const kind = params.get("kind") || "";
  const [filter, setFilter] = useState("");
  if (!catalog) return null;
  const needle = filter.trim().toLowerCase();
  if (kind === "lab") {
    const items = catalog.labs.filter((item) => !needle || item.title.toLowerCase().includes(needle));
    return (
      <div>
        <h1 className="font-serif text-4xl">Labs</h1>
        <p className="mt-2 max-w-3xl text-sm text-ink/70">
          Codio lab guides and project files. Review labs for the midterms and the final are marked exam prep on the roadmap.
        </p>
        <Input className="mt-4 max-w-sm" value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Filter by title" />
        <div className="mt-4 space-y-3">
          {items.map((item) => (
            <LabCard key={item.id} id={item.id} />
          ))}
          {items.length === 0 ? <p className="text-sm">No lab matched.</p> : null}
        </div>
      </div>
    );
  }

  if (kind === "hw") {
    const items = catalog.homework.filter((item) => !needle || item.title.toLowerCase().includes(needle));
    return (
      <div>
        <h1 className="font-serif text-4xl">Homework</h1>
        <p className="mt-2 max-w-3xl text-sm text-ink/70">
          Codio guides and project files are the Fall 2026 assignments. Writeups marked “older semester” are the public pages from earlier terms.
        </p>
        <Input className="mt-4 max-w-sm" value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Filter by title" />
        <div className="mt-4 space-y-3">
          {items.map((item) => (
            <article key={item.id} className="rounded-lg border border-line bg-card p-4">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-serif text-xl">{item.title}</h2>
                {item.legacy ? <Badge tone="warn">Older semester</Badge> : <Badge tone="note">Codio</Badge>}
              </div>
              <p className="mt-1 text-sm text-ink/70">{item.blurb}</p>
              <div className="mt-2 flex flex-wrap gap-3 text-sm">
                <Link className="font-semibold text-cardinal" to={docHref(item.guideId)}>
                  Open guide
                </Link>
                {item.codeIds.map((id) => {
                  const code = catalog.docs.find((doc) => doc.id === id);
                  return code ? (
                    <Link key={id} className="text-cardinal" to={docHref(id)}>
                      {code.title}
                    </Link>
                  ) : null;
                })}
              </div>
            </article>
          ))}
          {items.length === 0 ? <p className="text-sm">No homework matched.</p> : null}
        </div>
      </div>
    );
  }

  const docs = catalog.docs.filter((doc) => {
    if (kind === "page" && (doc.kind !== "page" || doc.legacy)) return false;
    if (kind === "lab") return false;
    if (kind === "slide" && doc.kind !== "slide") return false;
    if (kind === "note" && doc.kind !== "note") return false;
    if (kind && !["page", "slide", "note", "hw", "lab"].includes(kind) && doc.kind !== kind) return false;
    if (!kind) return false;
    if (!needle) return true;
    return `${doc.title} ${doc.file}`.toLowerCase().includes(needle);
  });

  if (!kind) {
    const files = catalog.files.filter((file) => !needle || file.path.toLowerCase().includes(needle));
    return (
      <div>
        <h1 className="font-serif text-4xl">All files</h1>
        <p className="mt-2 text-sm text-ink/70">{files.length} files from the archive. Compiled Codio binaries were left out.</p>
        <Input className="mt-4 max-w-sm" value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Filter by path" />
        <ul className="mt-4 divide-y divide-line rounded-lg border border-line bg-card">
          {files.map((file) => {
            const match = catalog.docs.find((doc) => doc.file === file.path || doc.download === file.path);
            return (
              <li key={file.path} className="flex items-center justify-between gap-3 px-3 py-2 text-sm">
                {match ? (
                  <Link className="truncate text-cardinal" to={docHref(match.id, 1)}>
                    {file.path}
                  </Link>
                ) : (
                  <a className="truncate text-cardinal" href={contentUrl(file.path)} download>
                    {file.path}
                  </a>
                )}
                <span className="shrink-0 text-xs text-ink/40">{Math.max(1, Math.round(file.bytes / 1024))} KB</span>
              </li>
            );
          })}
        </ul>
        {files.length === 0 ? <p className="mt-4 text-sm">No file matched.</p> : null}
      </div>
    );
  }

  const titles: Record<string, string> = { slide: "Slides", note: "Your notes", page: "Course pages" };
  return (
    <div>
      <h1 className="font-serif text-4xl">{titles[kind] || kindLabel(kind)}</h1>
      <Input className="mt-4 max-w-sm" value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Filter" />
      <ul className="mt-4 space-y-2">
        {docs.map((item) => (
          <li key={item.id}>
            <Link className="font-semibold text-cardinal" to={docHref(item.id, 1)}>
              {item.title}
            </Link>
            <p className="text-xs text-ink/50">{item.file}</p>
          </li>
        ))}
      </ul>
      {docs.length === 0 ? <p className="mt-4 text-sm">Nothing in this section matched.</p> : null}
    </div>
  );
}

export function RecordingsPage() {
  const { catalog } = useCatalog();
  if (!catalog) return null;
  return (
    <div>
      <h1 className="font-serif text-4xl">Lecture recordings</h1>
      <p className="mt-2 max-w-3xl text-sm text-ink/75">{catalog.recordingNote || "Links only. The videos are not stored in this site."}</p>
      <ul className="mt-4 divide-y divide-line rounded-lg border border-line bg-card">
        {catalog.recordings.map((row) => (
          <li key={row.lecture} className="flex flex-wrap items-baseline justify-between gap-2 px-3 py-2 text-sm">
            <span className="font-semibold">Lecture {row.lecture}</span>
            {row.url ? (
              <a className="text-cardinal underline decoration-cardinal/30" href={row.url}>
                Zoom recording
              </a>
            ) : (
              <span className="text-ink/60">{row.label}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
