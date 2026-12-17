// Pure (framework-free) logic for bulk question import: parsing, column mapping, validation, duplicate detection.
// Excel parsing itself lives in the UI layer (SheetJS is loaded on demand); everything here also runs in Node for testing.
import { subjects } from '../data/mock';
import { getExamCode } from '../hooks/useExaminations';

export const EXAMS = ['JAMB', 'WAEC', 'NECO'];
export const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
export const MIN_YEAR = 1990;
const LETTERS = ['A', 'B', 'C', 'D'];

const key = (s) => String(s ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
const clean = (v) => String(v ?? '').trim();

// ---------- Field definitions (single source for mapping, templates and validation) ----------
export const FIELDS = [
  { key: 'ref', label: 'Question ID (for images)', required: false, aliases: ['questionid', 'id', 'ref', 'qid', 'questionno', 'qno'] },
  { key: 'exam', label: 'Examination', required: true, aliases: ['exam', 'examination', 'examtype'] },
  { key: 'year', label: 'Year', required: true, aliases: ['year', 'examyear'] },
  { key: 'subject', label: 'Subject', required: true, aliases: ['subject'] },
  { key: 'topic', label: 'Topic', required: true, aliases: ['topic'] },
  { key: 'text', label: 'Question text', required: true, aliases: ['question', 'questiontext', 'text', 'questions'] },
  { key: 'optionA', label: 'Option A', required: true, aliases: ['optiona', 'a', 'choicea', 'answera'] },
  { key: 'optionB', label: 'Option B', required: true, aliases: ['optionb', 'b', 'choiceb', 'answerb'] },
  { key: 'optionC', label: 'Option C', required: true, aliases: ['optionc', 'c', 'choicec', 'answerc'] },
  { key: 'optionD', label: 'Option D', required: true, aliases: ['optiond', 'd', 'choiced', 'answerd'] },
  { key: 'answer', label: 'Correct answer (A–D)', required: true, aliases: ['correctanswer', 'answer', 'correct', 'correctoption', 'key'] },
  { key: 'explanation', label: 'Explanation', required: false, aliases: ['explanation', 'solution', 'rationale'] },
  { key: 'difficulty', label: 'Difficulty', required: false, aliases: ['difficulty', 'level'] },
{ key: 'imageFile', label: 'Image file name', required: false, aliases: ['imagefile', 'image', 'imagename', 'diagram', 'filename'] },
{ key: 'imageUrl', label: 'Image URL', required: false, aliases: ['imageurl', 'image_url', 'image link', 'imageurladdress'] },
];

// ---------- Templates ----------
export const TEMPLATE_HEADERS = ['question_id', 'exam', 'year', 'subject', 'topic', 'question', 'option_a', 'option_b', 'option_c', 'option_d', 'correct_answer', 'explanation', 'difficulty', 'image_file'];
export const TEMPLATE_ROWS = [
  ['Q1', 'JAMB', '2023', 'Mathematics', 'Algebra', 'Solve for x: 3x + 4 = 19.', '3', '4', '5', '6', 'C', '3x = 15, so x = 5.', 'Easy', ''],
  ['Q2', 'WAEC', '2022', 'Mathematics', 'Geometry', 'In the diagram, find the length of the hypotenuse.', '4 cm', '5 cm', '6 cm', '7 cm', 'B', 'By Pythagoras, 3² + 4² = 5².', 'Medium', 'Q2.png'],
];
export const TEMPLATE_NOTES = [
  'exam: JAMB, WAEC or NECO',
  'year: four digits, e.g. 2023',
  `subject: ${subjects.map((s) => s.name).join(', ')}`,
  'correct_answer: A, B, C or D (numbers 1-4 also work)',
  'difficulty: Easy, Medium or Hard (blank = Medium)',
  'question_id / image_file: optional; used to attach uploaded images (e.g. Q2.png)',
];

const csvCell = (v) => (/[",\n\r]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
export const templateCsv = () => '\uFEFF' + [TEMPLATE_HEADERS, ...TEMPLATE_ROWS].map((r) => r.map(csvCell).join(',')).join('\r\n');
export const templateJson = () => JSON.stringify({
  questions: TEMPLATE_ROWS.map((r) => ({
    question_id: r[0], exam: r[1], year: Number(r[2]), subject: r[3], topic: r[4], question: r[5],
    options: [r[6], r[7], r[8], r[9]], correct_answer: r[10], explanation: r[11], difficulty: r[12], ...(r[13] ? { image_file: r[13] } : {}),
  })),
}, null, 2);

// ---------- CSV parsing ----------
export function parseCSV(input) {
  const text = String(input).replace(/^\uFEFF/, '');
  const firstLine = text.split(/\r?\n/, 1)[0] || '';
  const counts = { ',': 0, ';': 0, '\t': 0 };
  let q = false;
  for (const ch of firstLine) { if (ch === '"') q = !q; else if (!q && ch in counts) counts[ch] += 1; }
  const delim = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
  const rows = []; let row = []; let cell = ''; let inQ = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQ) {
      if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i += 1; } else inQ = false; } else cell += ch;
    } else if (ch === '"') inQ = true;
    else if (ch === delim) { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i += 1; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += ch;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

// matrix (array of arrays, first row = headers) -> { headers, rows: [{ rowNumber, values }] }
export function matrixToObjects(matrix) {
  const nonEmpty = (r) => r.some((c) => clean(c) !== '');
  const start = matrix.findIndex(nonEmpty);
  if (start < 0) return { headers: [], rows: [] };
  const seen = {};
  const headers = matrix[start].map((h, i) => {
    let name = clean(h) || `Column ${i + 1}`;
    if (seen[name]) { seen[name] += 1; name = `${name} (${seen[name]})`; } else seen[name] = 1;
    return name;
  });
  const rows = [];
  matrix.slice(start + 1).forEach((r, idx) => {
    if (!nonEmpty(r)) return;
    const values = {}; headers.forEach((h, i) => { values[h] = clean(r[i]); });
    rows.push({ rowNumber: start + idx + 2, values });
  });
  return { headers, rows };
}

// ---------- Column mapping ----------
export function autoMapHeaders(headers) {
  const used = new Set(); const mapping = {};
  FIELDS.forEach((f) => {
    const h = headers.find((x) => !used.has(x) && f.aliases.includes(key(x)));
    mapping[f.key] = h || ''; if (h) used.add(h);
  });
  return mapping;
}
export const missingRequiredMappings = (mapping) => FIELDS.filter((f) => f.required && !mapping[f.key]).map((f) => f.label);
export const rowToRaw = (values, mapping) => Object.fromEntries(FIELDS.map((f) => [f.key, mapping[f.key] ? clean(values[mapping[f.key]]) : '']));

// ---------- JSON ----------
export function parseJsonQuestions(text) {
  let data;
  try { data = JSON.parse(String(text).replace(/^\uFEFF/, '')); } catch (e) { return { error: `Invalid JSON: ${e.message}` }; }
  const list = Array.isArray(data) ? data : Array.isArray(data?.questions) ? data.questions : null;
  if (!list) return { error: 'JSON must be an array of questions, or an object with a "questions" array.' };
  if (list.length === 0) return { error: 'The JSON file contains no questions.' };
  const items = list.map((item, i) => ({ rowNumber: i + 1, raw: jsonItemToRaw(item) }));
  return { items };
}
function jsonItemToRaw(item) {
  if (!item || typeof item !== 'object' || Array.isArray(item)) return { _fatal: 'Entry is not a question object' };
  const byKey = {}; Object.keys(item).forEach((k) => { byKey[key(k)] = item[k]; });
  const raw = {};
  FIELDS.forEach((f) => { const a = f.aliases.find((al) => byKey[al] !== undefined && !(f.key.startsWith('option') && al.length === 1 && Array.isArray(byKey.options))); raw[f.key] = a !== undefined ? clean(byKey[a]) : ''; });
  const opts = byKey.options ?? byKey.choices;
  if (Array.isArray(opts)) {
    LETTERS.forEach((L, i) => { raw[`option${L}`] = clean(opts[i]); });
    if (opts.length !== 4) raw._optionsCount = opts.length;
  } else if (opts && typeof opts === 'object') {
    const ok = {}; Object.keys(opts).forEach((k) => { ok[key(k)] = opts[k]; });
    LETTERS.forEach((L) => { raw[`option${L}`] = clean(ok[L.toLowerCase()]); });
  }
  if (typeof item.answer === 'number' || typeof item.correct_answer === 'number') raw.answer = clean(item.answer ?? item.correct_answer);
  return raw;
}

// ---------- Validation ----------
const subjectAlias = { maths: 'mathematics', math: 'mathematics', english: 'english', bio: 'biology', chem: 'chemistry', phy: 'physics' };
export function normalizeExam(v, examinations = []) {
  const k = key(v);

  const standardExams = ['JAMB', 'WAEC', 'NECO'];

  const standardMatch = standardExams.find(
    (exam) => key(exam) === k
  );

  if (standardMatch) return standardMatch;

  const match = examinations.find(
    (exam) =>
      key(exam.code) === k ||
      key(exam.name) === k ||
      key(getExamCode(exam.name)) === k
  );

  return match?.code || '';
}
export function parseAnswer(value, options) {
  const v = clean(value);
  if (!v) return { error: 'Correct answer is missing' };
  const m = v.match(/^(?:option\s*)?([A-Da-d])[.):]?$/i);
  if (m) return { index: LETTERS.indexOf(m[1].toUpperCase()) };
  if (/^[1-4]$/.test(v)) return { index: Number(v) - 1 };
  const hits = options.map((o, i) => (normText(o) && normText(o) === normText(v) ? i : -1)).filter((i) => i >= 0);
  if (hits.length === 1) return { index: hits[0] };
  return { error: `Correct answer "${v}" is not A, B, C or D` };
}
// Comparison form for question text / option text. Keeps math symbols (+ − ² / etc.) so "m/s" != "m/s²"
// and "2x + 5" != "2x - 5"; only case, spacing, quotes and sentence punctuation are ignored.
export const normText = (s) => String(s ?? '').normalize('NFKC').toLowerCase().replace(/[\u2212\u2013\u2014]/g, '-').replace(/[.,;:!?'"`\u2018\u2019\u201C\u201D]/g, ' ').replace(/\s+/g, ' ').trim();

export function validateRaw(raw, currentYear = new Date().getFullYear(),examinations = []
) {
  const errors = []; const warnings = []; const data = {};
  if (raw._fatal) return { data, errors: [raw._fatal], warnings };

  data.exam = normalizeExam(raw.exam ,examinations);
  if (!clean(raw.exam)) errors.push('Examination is missing'); else if (!data.exam) errors.push(`Unknown examination "${raw.exam}" (use ${EXAMS.join(', ')})`);

  const y = clean(raw.year);
  if (!y) errors.push('Year is missing');
  else if (!/^\d{4}(\.0+)?$/.test(y) || Number(y) < MIN_YEAR || Number(y) > currentYear) errors.push(`Year "${y}" is not valid (${MIN_YEAR}–${currentYear})`);
  else data.year = Math.trunc(Number(y));

  let subj = null;
  if (!clean(raw.subject)) errors.push('Subject is missing');
  else {
    const k = subjectAlias[key(raw.subject)] || key(raw.subject);
    subj = subjects.find((s) => key(s.name) === k);
    if (!subj) errors.push(`Unknown subject "${raw.subject}"`); else data.subject = subj.name;
  }
  if (!clean(raw.topic)) errors.push('Topic is missing');
  else {
    const t = subj?.topics.find((x) => key(x) === key(raw.topic));
    data.topic = t || clean(raw.topic);
    if (subj && !t) warnings.push(`New topic "${data.topic}" for ${subj.name}`);
  }

  data.text = clean(raw.text);
  if (!data.text) errors.push('Question text is missing'); else if (data.text.length < 10) warnings.push('Question text is very short');

  data.options = LETTERS.map((L) => clean(raw[`option${L}`]));
  if (raw._optionsCount !== undefined) errors.push(`Expected exactly 4 options but found ${raw._optionsCount}`);
  data.options.forEach((o, i) => { if (!o && raw._optionsCount === undefined) errors.push(`Option ${LETTERS[i]} is missing`); });
  const filled = data.options.filter(Boolean).map(normText);
  if (new Set(filled).size !== filled.length) errors.push('Two or more options are identical');

  const a = parseAnswer(raw.answer, data.options);
  if (a.error) errors.push(a.error);
  else if (!data.options[a.index]) errors.push(`Correct answer ${LETTERS[a.index]} points to an empty option`);
  else data.answer = a.index;

  data.explanation = clean(raw.explanation);
  if (!data.explanation) warnings.push('No explanation provided');

  const d = clean(raw.difficulty);
  if (!d) data.difficulty = 'Medium';
  else { const hit = DIFFICULTIES.find((x) => x.toLowerCase() === d.toLowerCase()); if (hit) data.difficulty = hit; else errors.push(`Difficulty "${d}" must be Easy, Medium or Hard`); }

 data.ref = clean(raw.ref);
data.imageFile = clean(raw.imageFile);
data.imageUrl = clean(raw.imageUrl);
  return { data, errors, warnings };
}

// rawList: [{ rowNumber, raw }] ; existing: current question bank
export function buildRows(rawList, existing, currentYear = new Date().getFullYear(),
  examinations = []) {
  const bankKeys = new Map(existing.map((q) => [normText(q.text), q]));
  const fileKeys = new Map();
  return rawList.map(({ rowNumber, raw }) => {
    const { data, errors, warnings } = validateRaw(raw, currentYear,examinations);
    let duplicateOf = null;
    if (!errors.length) {
      const k = normText(data.text);
      if (bankKeys.has(k)) { const q = bankKeys.get(k); duplicateOf = `question #${q.id} in the bank (${q.exam} ${q.year})`; }
      else if (fileKeys.has(k)) duplicateOf = `row ${fileKeys.get(k)} of this file`;
      else fileKeys.set(k, rowNumber);
    }
    return { id: `row-${rowNumber}`, rowNumber, data, errors, warnings, duplicateOf, include: errors.length === 0 && !duplicateOf, removed: false, manualImage: null };
  });
}

export const rowStatus = (r) => (r.errors.length ? 'invalid' : r.duplicateOf ? 'duplicate' : 'valid');

// ---------- Image association ----------
export const fileKey = (name) => String(name).replace(/\.[^.]+$/, '').trim().toLowerCase();
export function resolveRowImage(row, imageLib) {
  if (row.manualImage) {
    return { src: row.manualImage, name: 'attached manually' };
  }

  if (row.data.imageUrl) {
    return { src: row.data.imageUrl, name: 'image URL' };
  }

  const byFile = row.data.imageFile && imageLib[fileKey(row.data.imageFile)];
  const byRef = row.data.ref && imageLib[fileKey(row.data.ref)];
  const hit = byFile || byRef;

  return hit ? { src: hit.dataUrl, name: hit.name } : null;
}
// match uploaded file names like "12.png" or "q12.jpg" to existing numeric question IDs
export function bankIdFromFileName(name) {
  const m = fileKey(name).match(/^(?:q|id)?[-_ ]?(\d+)$/);
  return m ? Number(m[1]) : null;
}
