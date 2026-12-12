function toItem(row) {
  return { ...row, done: row.done === 1 };
}

export function createD1Store(db) {
  return {
    async list() {
      const { results } = await db.prepare("SELECT id, title, done, created_at FROM items ORDER BY id").all();
      return results.map(toItem);
    },

    async create(title) {
      const row = await db.prepare(`
        INSERT INTO items (title, done, created_at) VALUES (?, 0, ?)
        RETURNING id, title, done, created_at
      `).bind(title, new Date().toISOString()).first();
      return toItem(row);
    },

    async setDone(id, done) {
      const row = await db.prepare(`
        UPDATE items SET done = ? WHERE id = ?
        RETURNING id, title, done, created_at
      `).bind(Number(done), id).first();
      return row ? toItem(row) : null;
    },
  };
}
