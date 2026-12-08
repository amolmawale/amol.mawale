const monthYear = new Intl.DateTimeFormat("en-IN", {
  month: "long",
  year: "numeric",
});

const fullDate = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function formatDisplayDate(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";

  const match = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(trimmed);
  if (!match) return trimmed;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = match[3] ? Number(match[3]) : 1;
  const date = new Date(year, month - 1, day);
  if (Number.isNaN(date.getTime())) return trimmed;

  return match[3] ? fullDate.format(date) : monthYear.format(date);
}

export function dateValue(value: string) {
  const iso = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(value.trim());
  if (iso) {
    return Date.UTC(Number(iso[1]), Number(iso[2]) - 1, iso[3] ? Number(iso[3]) : 1);
  }
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}
