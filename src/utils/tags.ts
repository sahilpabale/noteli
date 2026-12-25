// The notes API already stores and lists titles, so tags travel with the note.
export function parseTag(value: string): string {
  const name = value.trim().replace(/^#/, "");
  if (!name || /[\s#]/.test(name)) {
    throw new Error("Use a single tag name without spaces.");
  }
  return "#" + name;
}

export function hasTag(title: string, tag: string): boolean {
  return title.toLowerCase().split(/\s+/).includes(tag.toLowerCase());
}
