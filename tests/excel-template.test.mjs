import assert from "node:assert/strict";
import fs from "node:fs/promises";
import test from "node:test";
import readXlsxFile from "read-excel-file/node";
import ts from "typescript";

const expectedHeaders = ["id", "chu_de", "do_sau", "giai_doan", "cau_hoi", "muc_tieu", "dao_sau_1", "dao_sau_2", "nhay_cam", "hanh_dong"];

async function loadData() {
  const source = await fs.readFile(new URL("../app/data.ts", import.meta.url), "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText;
  const data = await import(`data:text/javascript;base64,${Buffer.from(output).toString("base64")}`);
  return { questions: data.defaultQuestions, topics: data.topics };
}

test("Excel template contains every default question in importable form", async () => {
  const { questions, topics } = await loadData();
  const workbookPath = new URL("../public/mau-cap-nhat-270-cau-hoi.xlsx", import.meta.url);
  const rows = await readXlsxFile(workbookPath, { sheet: "Cap nhat cau hoi" });

  assert.deepEqual(rows[0], expectedHeaders);
  assert.equal(rows.length, questions.length + 1);

  const byId = new Map(rows.slice(1).map((row) => [row[0], row]));
  for (const question of questions) {
    const row = byId.get(question.id);
    assert.ok(row, `Missing Excel row for ${question.id}`);
    assert.equal(row[1], question.topic);
    assert.equal(row[2], question.depth);
    assert.equal(row[4], question.prompt);
    assert.equal(row[8], question.sensitive ? "TRUE" : "FALSE");
    assert.equal(row[9], "them_sua");
  }

  const catalogRows = await readXlsxFile(workbookPath, { sheet: "Danh muc" });
  const catalogTopicIds = new Set(catalogRows.slice(1).map((row) => row[0]).filter(Boolean));
  assert.deepEqual(catalogTopicIds, new Set(topics.map((topic) => topic.id)));
});
