-- Synthetic local proof only. Production schema is a design in docs/DATABASE.md.
CREATE TABLE IF NOT EXISTS foundation_probe (id TEXT PRIMARY KEY, value TEXT NOT NULL);
INSERT OR REPLACE INTO foundation_probe (id, value) VALUES ('fixture', 'd1-local-ok');
