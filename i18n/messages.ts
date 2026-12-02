function isMessageObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const completeNamespaces = ["pages.pharmaApp", "layout.header.modules.pharma"];

// Keep untranslated branches available while a locale's catalog is incomplete.
// Arrays are replaced as a whole so translated lists keep their own ordering.
export function mergeMessages<T extends Record<string, unknown>>(
  fallback: T,
  translations: Record<string, unknown>,
): T {
  return mergeBranch(fallback, translations, []) as T;
}

function mergeBranch(
  fallback: Record<string, unknown>,
  translations: Record<string, unknown>,
  path: string[],
): Record<string, unknown> {
  // Pharma is fully translated. Never conceal a missing translation with English.
  const namespace = path.join(".");
  if (completeNamespaces.includes(namespace))
    return translations;
  const messages: Record<string, unknown> = { ...fallback };

  for (const [key, value] of Object.entries(translations)) {
    const original = messages[key];
    messages[key] =
      isMessageObject(original) && isMessageObject(value)
        ? mergeBranch(original, value, [...path, key])
        : value;
  }

  // Also remove a complete missing Pharma branch, including missing ancestors.
  for (const [key, value] of Object.entries(fallback)) {
    if (
      !(key in translations) && isMessageObject(value) &&
      completeNamespaces.some((namespace) =>
        namespace === [...path, key].join(".") ||
        namespace.startsWith([...path, key].join(".") + "."))
    )
      messages[key] = mergeBranch(value, {}, [...path, key]);
  }
  return messages;
}
