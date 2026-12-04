import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { useCatalog } from "./catalog";
import { Shell } from "./components/Shell";
import { DocPage, DrillsPage, ExamsPage, InfoPage, LibraryPage, RecordingsPage, Roadmap, SearchPage, UnitPage } from "./pages";
import { PracticeExam, PracticeHome, PracticeSandbox, QuestionPractice, TopicPractice } from "./practice/Practice";

function Gate() {
  const { catalog, error } = useCatalog();
  if (error) {
    return (
      <p className="rounded-md border border-cardinal/30 bg-card px-3 py-2 text-sm text-cardinal">
        The course index did not load. {error}
      </p>
    );
  }
  if (!catalog) return <p className="text-sm text-ink/60">Loading the course index…</p>;
  return <Outlet />;
}

export function App() {
  return (
    <Shell>
      <Routes>
        <Route element={<Gate />}>
          <Route path="/" element={<Roadmap />} />
          <Route path="/unit/:id" element={<UnitPage />} />
          <Route path="/doc/:id" element={<DocPage />} />
          <Route path="/exams" element={<ExamsPage />} />
          <Route path="/drills" element={<DrillsPage />} />
          <Route path="/practice" element={<PracticeHome />} />
          <Route path="/practice/sandbox" element={<PracticeSandbox />} />
          <Route path="/practice/exam" element={<PracticeExam />} />
          <Route path="/practice/topic/:topic" element={<TopicPractice />} />
          <Route path="/practice/q/:id" element={<QuestionPractice />} />
          <Route path="/info" element={<InfoPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/recordings" element={<RecordingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Shell>
  );
}
