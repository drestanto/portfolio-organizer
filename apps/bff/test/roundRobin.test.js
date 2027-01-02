const test = require("node:test");
const assert = require("node:assert/strict");

const {
  chunkFiles,
  RoundRobinScheduler,
  dispatchChunks,
} = require("../src/scheduler/roundRobin");

test("Split 55 files into 6 chunks", () => {
  const chunks = chunkFiles(Array(55).fill("photo.jpg"));

  assert.deepEqual(
    chunks.map(chunk => chunk.length),
    [10, 10, 10, 10, 10, 5]
  );
});

test("Empty files produce no chunks", () => {
  assert.deepEqual(chunkFiles([]), []);
});

test("Round Robin distributes chunks fairly", () => {
  const scheduler = new RoundRobinScheduler(10);

  scheduler.addJob("A", Array(25).fill("photo.jpg"));
  scheduler.addJob("B", Array(15).fill("video.mp4"));

  const order = [];

  while (scheduler.hasJobs()) {
    order.push(scheduler.nextChunk().jobId);
  }

  assert.deepEqual(order, ["A", "B", "A", "B", "A"]);
});

test("Empty queue returns null", () => {
  const scheduler = new RoundRobinScheduler();

  assert.equal(scheduler.nextChunk(), null);
});

test("Dispatch chunks asynchronously in Round Robin order", async () => {
  const scheduler = new RoundRobinScheduler(10);
  const results = [];

  scheduler.addJob("A", Array(25).fill("photo.jpg"));
  scheduler.addJob("B", Array(15).fill("video.mp4"));

  await dispatchChunks(scheduler, async (chunk) => {
    // Simulate backend processing delay
    await new Promise(resolve => setTimeout(resolve, 20));

    results.push(`${chunk.jobId}:${chunk.files.length}`);
  });

  assert.deepEqual(results, [
    "A:10",
    "B:10",
    "A:10",
    "B:5",
    "A:5",
  ]);

  assert.equal(scheduler.hasJobs(), false);
});