// Jalankan dari apps/frontend: node --test tests/progress.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

globalThis.window = { portfolioOrganizer: { bffBaseUrl: "http://bff", getFilePath: (f) => f.name } };

let statusReply; // balasan GET /media/jobs/:id untuk tiap test
let polls = 0;
globalThis.fetch = async (url) => {
  const isStatus = url.includes("/media/jobs/");
  if (isStatus) polls += 1;
  const body = isStatus ? statusReply() : { job_id: "job-1" };
  return { ok: true, status: 200, json: async () => body };
};

const progress = await import("../src/modules/media-import/progress.js");
const flush = () => new Promise((resolve) => setImmediate(resolve));
async function tick(t) {
  t.mock.timers.tick(800);
  await flush();
}

test("konversi progress selalu 0-100", () => {
  assert.equal(progress.toPercent(45), 45);
  assert.equal(progress.toPercent(-5), 0);
  assert.equal(progress.toPercent(140), 100);
  assert.equal(progress.toPercent({ done: 1, total: 4 }), 25);
  assert.equal(progress.toPercent({ done: 9, total: 4 }), 100);
  assert.equal(progress.toPercent({ done: 0, total: 0 }), 0);
  assert.equal(progress.toPercent(undefined), 0);
  assert.equal(progress.toPercent(NaN), 0);
});

for (const status of ["completed", "failed", "cancelled"]) {
  test(`polling berhenti saat status ${status}`, async (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    statusReply = () => ({ status, progress: 50 });
    polls = 0;
    await progress.startImport("a1", [{ name: "f.jpg" }]);
    await flush();
    await tick(t);
    await tick(t);
    assert.equal(polls, 1);
    assert.equal(progress.getState().busy, false);
  });
}

test("retry habis: job ID tetap, import terkunci, bisa dilanjutkan", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  statusReply = () => {
    throw new Error("putus");
  };
  polls = 0;
  await progress.startImport("a1", [{ name: "f.jpg" }]);
  await flush();
  for (let i = 0; i < 5; i += 1) await tick(t);
  assert.equal(polls, 4); // 1 percobaan + 3 retry
  assert.equal(progress.getState().jobId, "job-1");
  assert.equal(progress.getState().connectionLost, true);
  assert.equal(progress.isBusy(), true);

  statusReply = () => ({ status: "completed", progress: 100 });
  progress.retryPolling();
  await flush();
  assert.equal(progress.getState().percent, 100);
  assert.equal(progress.isBusy(), false);
});
