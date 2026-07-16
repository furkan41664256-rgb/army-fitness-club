-- Army Fitness Club — lead/contact submissions (additive)
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT DEFAULT '',
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  message TEXT DEFAULT '',
  type TEXT DEFAULT 'contact',
  created_at INTEGER NOT NULL
);
