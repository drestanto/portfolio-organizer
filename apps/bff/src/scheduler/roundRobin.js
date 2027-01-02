// OS-2: Round Robin & Chunking

// Start with 10 files per chunk to balance scheduling
// frequency and processing overhead. Validate through testing.
const CHUNK_SIZE = 10;

function chunkFiles(files, chunkSize = CHUNK_SIZE) {
  if (!Array.isArray(files)) {
    throw new TypeError("Files must be an array");
  }

  if (!Number.isInteger(chunkSize) || chunkSize < 1) {
    throw new Error("Invalid chunk size");
  }

  const chunks = [];

  for (let i = 0; i < files.length; i += chunkSize) {
    chunks.push(files.slice(i, i + chunkSize));
  }

  return chunks;
}

class RoundRobinScheduler {
  constructor(chunkSize = CHUNK_SIZE) {
    this.chunkSize = chunkSize;
    this.queue = [];
  }

  addJob(jobId, files) {
    const chunks = chunkFiles(files, this.chunkSize);

    if (chunks.length === 0) return;

    this.queue.push({ jobId, chunks });
  }

  nextChunk() {
    if (this.queue.length === 0) return null;

    // Take the first job from the queue
    const job = this.queue.shift();

    // Take one chunk for this scheduling turn
    const chunk = job.chunks.shift();

    // Move unfinished jobs to the back of the queue
    if (job.chunks.length > 0) {
      this.queue.push(job);
    }

    return {
      jobId: job.jobId,
      files: chunk,
    };
  }

  hasJobs() {
    return this.queue.length > 0;
  }
}

async function dispatchChunks(scheduler, sendChunk) {
  while (scheduler.hasJobs()) {
    const chunk = scheduler.nextChunk();

    await sendChunk(chunk);
  }
}

module.exports = {
  CHUNK_SIZE,
  chunkFiles,
  RoundRobinScheduler,
  dispatchChunks,
};