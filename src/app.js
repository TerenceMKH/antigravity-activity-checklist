import { apiStore } from "./api-store.js";
import { browserStore } from "./browser-store.js";
import { cleanTitle, titleError } from "./title.js";

const mode = document.body.dataset.checkpoint;
const store = mode === "browser" ? browserStore : apiStore;
const checkpoints = {
  browser: {
    name: "1. Browser-only",
    storage: "Items are stored in this browser profile.",
    exercise: "Add an item, tick it, and reload. Then check the list in a fresh browser profile.",
  },
  mock: {
    name: "2. Mock API",
    storage: "Items are shared until the mock server restarts.",
    exercise: "Open Network in your browser tools and add an item. Look for POST /api/items and status 201.",
  },
  d1: {
    name: "3. Local D1",
    storage: "Items are saved in the local D1 database.",
    exercise: "Add an item, restart the server, then confirm the item is still here.",
  },
  rehearsal: {
    name: "4. Hosted rehearsal",
    storage: "Items are saved in a separate local practice database.",
    exercise: "Add a different item. Compare this list with Local D1 to check that they are separate.",
  },
  hosted: {
    name: "4. Hosted",
    storage: "Items are saved in the hosted practice database.",
    exercise: "Add an item, reload, and confirm it is still here. Use made-up items for practice.",
  },
};
const checkpoint = checkpoints[mode] ?? checkpoints.d1;

const form = document.getElementById("add-item");
const titleInput = document.getElementById("title");
const addButton = document.getElementById("add-button");
const formError = document.getElementById("form-error");
const list = document.getElementById("items");
const status = document.getElementById("status");
const retry = document.getElementById("retry");
let loaded = false;
let adding = false;

document.getElementById("checkpoint-name").textContent = checkpoint.name;
document.getElementById("storage").textContent = checkpoint.storage;
document.getElementById("checkpoint-exercise").textContent = checkpoint.exercise;

function addRow(item) {
  const row = document.createElement("li");
  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = item.done;
  const title = document.createElement("span");
  title.textContent = item.title;
  const error = document.createElement("p");
  error.className = "item-error";
  error.setAttribute("role", "alert");
  error.hidden = true;

  checkbox.addEventListener("change", async () => {
    const wasFocused = document.activeElement === checkbox;
    checkbox.disabled = true;
    error.hidden = true;

    try {
      const updated = await store.setDone(item.id, checkbox.checked);
      item.done = updated.done;
      status.textContent = item.done ? "Item marked done." : "Item marked unfinished.";
    } catch {
      error.textContent = "Could not save the change. Reload to check the saved state.";
      error.hidden = false;
    } finally {
      checkbox.checked = item.done;
      checkbox.disabled = false;
      if (wasFocused && document.activeElement === document.body) checkbox.focus();
    }
  });

  label.append(checkbox, title);
  row.append(label, error);
  list.append(row);
}

async function load() {
  loaded = false;
  addButton.disabled = true;
  retry.hidden = true;
  status.textContent = "Loading items…";

  try {
    const items = await store.list();
    list.replaceChildren();
    for (const item of items) addRow(item);
    status.textContent = items.length ? "" : "No items yet.";
    loaded = true;
    addButton.disabled = false;
  } catch {
    status.textContent = "Could not load the checklist. Check that the server or browser storage is available.";
    retry.hidden = false;
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!loaded || adding) return;

  formError.hidden = true;
  const title = cleanTitle(titleInput.value);
  if (title === null) {
    formError.textContent = titleError;
    formError.hidden = false;
    titleInput.focus();
    return;
  }

  adding = true;
  addButton.disabled = true;
  try {
    addRow(await store.create(title));
    status.textContent = "Item added.";
    form.reset();
    titleInput.focus();
  } catch {
    formError.textContent = "Could not confirm the item was saved. Reload before trying again.";
    formError.hidden = false;
  } finally {
    adding = false;
    addButton.disabled = false;
  }
});

retry.addEventListener("click", load);
load();
