import fs from "node:fs/promises";
import ts from "typescript";

const source = await fs.readFile(new URL("../app/data.ts", import.meta.url), "utf8");
const output = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
}).outputText;
const data = await import(`data:text/javascript;base64,${Buffer.from(output).toString("base64")}`);
const { defaultQuestions, dares, penalties, stages, topics } = data;

const problems = [];
const ids = new Set();
const topicIds = new Set(topics.map((topic) => topic.id));
const stageIds = new Set(stages.map((stage) => stage.id));
const normalizedQuestions = new Map();
const mainPrompts = [];
const topicCounts = new Map(topics.map((topic) => [topic.id, 0]));

function oneQuestionMark(value) {
  return typeof value === "string" && value.endsWith("?") && (value.match(/\?/g) ?? []).length === 1;
}

function normalizeQuestion(value) {
  return value
    .toLocaleLowerCase("vi")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function registerQuestion(value, label) {
  const normalized = normalizeQuestion(value);
  const existing = normalizedQuestions.get(normalized);
  if (existing) problems.push(`Câu hỏi trùng: ${label} giống ${existing}`);
  else normalizedQuestions.set(normalized, label);
}

function tokenSet(value) {
  return new Set(normalizeQuestion(value).split(" ").filter((token) => token.length > 2));
}

function similarity(left, right) {
  const leftTokens = tokenSet(left);
  const rightTokens = tokenSet(right);
  const overlap = [...leftTokens].filter((token) => rightTokens.has(token)).length;
  const total = new Set([...leftTokens, ...rightTokens]).size;
  return total ? overlap / total : 0;
}

for (const question of defaultQuestions) {
  if (ids.has(question.id)) problems.push(`ID trùng: ${question.id}`);
  ids.add(question.id);
  registerQuestion(question.prompt, `${question.id} · câu chính`);
  question.followUps.forEach((followUp, index) => registerQuestion(followUp, `${question.id} · đào sâu ${index + 1}`));
  mainPrompts.push(question);
  topicCounts.set(question.topic, (topicCounts.get(question.topic) ?? 0) + 1);
  if (!topicIds.has(question.topic)) problems.push(`Sai chủ đề: ${question.id}`);
  if (![1, 2, 3, 4].includes(question.depth)) problems.push(`Sai độ sâu: ${question.id}`);
  if (!question.stages?.length || question.stages.some((stage) => !stageIds.has(stage))) problems.push(`Sai giai đoạn: ${question.id}`);
  if (!oneQuestionMark(question.prompt) || question.prompt.length < 12 || question.prompt.length > 180) problems.push(`Sai câu chính: ${question.id}`);
  if (!question.goal?.trim()) problems.push(`Thiếu mục tiêu: ${question.id}`);
  if (question.followUps?.length !== 2 || question.followUps.some((followUp) => !oneQuestionMark(followUp))) problems.push(`Sai câu đào sâu: ${question.id}`);
  if (question.topic === "than-mat-chuyen-ay" && !question.sensitive) problems.push(`Thiếu cờ nhạy cảm: ${question.id}`);
}

for (let left = 0; left < mainPrompts.length; left += 1) {
  for (let right = left + 1; right < mainPrompts.length; right += 1) {
    if (similarity(mainPrompts[left].prompt, mainPrompts[right].prompt) >= 0.62) {
      problems.push(`Câu chính quá giống nhau: ${mainPrompts[left].id} và ${mainPrompts[right].id}`);
    }
  }
}

for (const dare of dares) {
  if (ids.has(dare.id)) problems.push(`ID trùng: ${dare.id}`);
  ids.add(dare.id);
  if (!topicIds.has(dare.topic) || !dare.stages?.length) problems.push(`Sai thử thách: ${dare.id}`);
  if (![2, 3, 4, 5].includes(dare.points)) problems.push(`Sai điểm thử thách: ${dare.id}`);
  if (/(^|\s)(ôm|nắm tay|bức ảnh|chụp ảnh)(\s|[.,])/iu.test(dare.prompt) && !dare.consentRequired) problems.push(`Thiếu đồng thuận: ${dare.id}`);
  if (dare.topic === "than-mat-chuyen-ay" && (!dare.sensitive || !dare.consentRequired)) problems.push(`Sai an toàn thử thách: ${dare.id}`);
}

if (topics.length !== 15) problems.push(`Cần 15 chủ đề, hiện có ${topics.length}`);
if (defaultQuestions.length !== 270) problems.push(`Cần 270 câu Thật, hiện có ${defaultQuestions.length}`);
for (const [topicId, count] of topicCounts) {
  if (count !== 18) problems.push(`Chủ đề ${topicId} cần 18 câu, hiện có ${count}`);
}
if (dares.length !== 36) problems.push(`Cần 36 thử thách, hiện có ${dares.length}`);
if (penalties.length !== 18) problems.push(`Cần 18 hình phạt, hiện có ${penalties.length}`);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

console.log(`Nội dung hợp lệ: ${defaultQuestions.length} câu Thật, ${dares.length} thử thách, ${penalties.length} hình phạt, ${topics.length} chủ đề.`);
