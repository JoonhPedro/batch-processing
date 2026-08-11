/**
 * Escapa valores para o CSV conforme o padrão RFC 4180.
 */
export const csvField = (value: unknown): string => {
  if (Array.isArray(value)) {
    return value.map(csvField).join(',');
  }

  if (value == null) return '';

  const rawStr = String(value);
  const sanitized = /^[=+\-@]/.test(rawStr) ? `'${rawStr}` : rawStr;

  return /[",\n\r]/.test(sanitized)
    ? `"${sanitized.replace(/"/g, '""')}"`
    : sanitized;
};

/**
 * Une a lista de cores utilizando o caractere pipe (|).
 */
export const formatColors = (colors?: unknown): string => {
  if (typeof colors === 'string') {
    return colors.trim();
  }

  if (!Array.isArray(colors)) return '';

  return colors
    .filter(
      (item): item is string =>
        typeof item === 'string' && Boolean(item.trim()),
    )
    .map((item) => item.trim())
    .join('|');
};

export const safeJsonParse = <T>(jsonString: string): T | null => {
  try {
    const parsed = JSON.parse(jsonString) as T;

    if (
      parsed === null ||
      typeof parsed !== 'object' ||
      Array.isArray(parsed)
    ) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
};
