import { parseISO, format, isValid } from 'date-fns';

export const formatDate = (date?: unknown): string => {
  if (typeof date !== 'string') return '';

  const trimmed = date.trim();
  if (!trimmed) return '';

  const parsedDate = parseISO(trimmed);

  return isValid(parsedDate) ? format(parsedDate, 'yyyy-MM-dd') : '';
};
