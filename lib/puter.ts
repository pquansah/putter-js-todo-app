// Lazily loads Puter.js via dynamic import to avoid SSR issues.
// All puter.* calls must run in the browser (useEffect / event handlers).
export async function getPuter() {
  const mod = await import("@heyputer/puter.js");
  // The package exports a default singleton instance
  return mod.default as typeof import("@heyputer/puter.js").default;
}

// KV key used to store the entire todos array as a JSON string
export const TODOS_KEY = "todos";
