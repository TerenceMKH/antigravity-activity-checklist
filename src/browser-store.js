const key = "antigravity-activity-checklist/items-v1";

function list() {
  return JSON.parse(localStorage.getItem(key) ?? "[]");
}

function save(items) {
  localStorage.setItem(key, JSON.stringify(items));
}

export const browserStore = {
  list,

  create(title) {
    const items = list();
    const item = {
      id: (items.at(-1)?.id ?? 0) + 1,
      title,
      done: false,
      created_at: new Date().toISOString(),
    };
    save([...items, item]);
    return item;
  },

  setDone(id, done) {
    const items = list();
    const item = items.find((candidate) => candidate.id === id);
    if (!item) throw new Error("This item is no longer in this browser.");

    item.done = done;
    save(items);
    return item;
  },
};
