export type PageText = {
  n: number;
  anchor: string;
  text: string;
};

export type Doc = {
  id: string;
  kind: string;
  title: string;
  file: string;
  download: string;
  units: string[];
  searchable: boolean;
  legacy: boolean;
  stale: boolean;
  solution: boolean;
  examId: string | null;
  pages: PageText[];
};

export type Unit = {
  id: string;
  order: number;
  focus: boolean;
  focusRank: number | null;
  title: string;
  lectures: string;
  blurb: string;
  slideIds: string[];
  hwIds: string[];
  labIds: string[];
  legacyHwIds: string[];
  noteIds: string[];
  questionIds: string[];
};

export type Homework = {
  id: string;
  title: string;
  blurb: string;
  skills: string[];
  units: string[];
  legacy: boolean;
  guideId: string;
  instructionId: string | null;
  codeIds: string[];
  altCodeIds: string[];
  altGuideId: string | null;
};

export type Lab = {
  id: string;
  title: string;
  blurb: string;
  skills: string[];
  units: string[];
  examPrep: boolean;
  guideId: string;
  codeIds: string[];
};

export type Question = {
  id: string;
  examId: string;
  docId: string;
  page: number;
  anchor: string;
  label: string;
  units: string[];
  tracing: boolean;
  redacted: boolean;
  excerpt: string;
  solution: boolean;
};

export type Exam = {
  id: string;
  semester: string;
  semesterOrder: number;
  title: string;
  docId: string;
  solution: boolean;
  priority: boolean;
  note: string;
  questionIds: string[];
  relatedDocIds: string[];
};

export type Recording = {
  lecture: string;
  label: string;
  url: string;
};

export type FileEntry = {
  path: string;
  bytes: number;
  kind: string;
};

export type Catalog = {
  course: string;
  term: string;
  instructor: string;
  final: { when: string; where: string; minutes: number; format: string };
  gradingExcerpt: string;
  units: Unit[];
  homework: Homework[];
  labs: Lab[];
  examPrepLabIds: string[];
  docs: Doc[];
  questions: Question[];
  drills: string[];
  exams: Exam[];
  recordings: Recording[];
  recordingNote: string;
  files: FileEntry[];
  gaps: string[];
};
