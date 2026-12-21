-- PDC-1: skema inti. Tambahkan tabel participants & results di sini.
-- TODO: lengkapi kolom sesuai SPEC.md §4 (Participant, Result).

CREATE TABLE IF NOT EXISTS meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS activities (
    id TEXT PRIMARY KEY,            -- UUID
    type TEXT NOT NULL,             -- 'training' | 'internship' | 'competition'
    title TEXT NOT NULL,
    date TEXT NOT NULL,
    description TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- TODO (PDC-1): CREATE TABLE participants (..., consent_minor INTEGER NOT NULL DEFAULT 0);
-- TODO (PDC-1): CREATE TABLE results (...);
