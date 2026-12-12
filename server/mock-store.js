export function createMockStore() {
  const items = [{
    id: 1,
    title: "Check the room booking",
    done: false,
    created_at: "2026-01-01T09:00:00.000Z",
  }];

  return {
    list: () => items,

    create(title) {
      const item = {
        id: items.at(-1).id + 1,
        title,
        done: false,
        created_at: new Date().toISOString(),
      };
      items.push(item);
      return item;
    },

    setDone(id, done) {
      const item = items.find((candidate) => candidate.id === id);
      if (!item) return null;
      item.done = done;
      return item;
    },
  };
}
