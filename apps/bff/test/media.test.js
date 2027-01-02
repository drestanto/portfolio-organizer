const test = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const mediaRouter = require("../src/routes/media");

test("Import batch returns one job ID", async (t) => {
  const realFetch = globalThis.fetch;
  const requests = [];

  // Mock backend response
  t.mock.method(globalThis, "fetch", async (url, options) => {
    requests.push({
      url,
      body: JSON.parse(options.body),
    });

    return new Response(
      JSON.stringify({ job_id: "mock-job-001" }),
      { status: 202 }
    );
  });

  const app = express();
  app.use(express.json());
  app.use("/media", mediaRouter);

  const server = app.listen(0, "127.0.0.1");

  t.after(() => {
    return new Promise(resolve => server.close(resolve));
  });

  await new Promise(resolve => server.once("listening", resolve));

  const port = server.address().port;

  const payload = {
    activity_id: "test-activity",
    files: Array.from({ length: 55 }, (_, i) => ({
      path: `media/originals/photo_${i + 1}.jpg`,
    })),
  };

  const response = await realFetch(
    `http://127.0.0.1:${port}/media/import`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }
  );

  assert.equal(response.status, 202);
  assert.equal((await response.json()).job_id, "mock-job-001");
  assert.equal(requests.length, 1);
  assert.deepEqual(requests[0].body, payload);
});
