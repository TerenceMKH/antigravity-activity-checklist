async function request(path, method = "GET", data) {
  const response = await fetch(path, {
    method,
    ...(data === undefined ? {} : {
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  });
  const isJson = response.headers.get("Content-Type")?.includes("application/json");
  const result = isJson ? await response.json() : null;
  if (!response.ok || !isJson) {
    throw new Error(result?.error ?? "The checklist server did not return a usable response.");
  }
  return result;
}

export const apiStore = {
  list: () => request("/api/items"),
  create: (title) => request("/api/items", "POST", { title }),
  setDone: (id, done) => request(`/api/items/${id}`, "PATCH", { done }),
};
