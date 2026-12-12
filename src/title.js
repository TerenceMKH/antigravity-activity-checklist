export function cleanTitle(value) {
  if (typeof value !== "string") return null;

  const title = value.trim();
  if (!title || [...title].length > 100 || title.includes("\0")) return null;

  return title;
}

export const titleError = "Enter an item title between 1 and 100 characters.";
