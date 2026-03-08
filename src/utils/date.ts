const KO_LOCALE = 'ko-KR';

export function pad(value: number) {
  return value.toString().padStart(2, '0');
}

export function getDateKey(dateLike: Date | string) {
  const date = new Date(dateLike);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function startOfDay(dateLike: Date | string) {
  const date = new Date(dateLike);
  date.setHours(0, 0, 0, 0);
  return date;
}

export function endOfDay(dateLike: Date | string) {
  const date = new Date(dateLike);
  date.setHours(23, 59, 59, 999);
  return date;
}

export function addDays(dateLike: Date | string, amount: number) {
  const date = new Date(dateLike);
  date.setDate(date.getDate() + amount);
  return date;
}

export function isSameDay(left: Date | string, right: Date | string) {
  return getDateKey(left) === getDateKey(right);
}

export function isSameMonth(left: Date | string, right: Date | string) {
  const a = new Date(left);
  const b = new Date(right);
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

export function formatDate(dateLike: Date | string) {
  return new Intl.DateTimeFormat(KO_LOCALE, {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  }).format(new Date(dateLike));
}

export function formatDateTime(dateLike: Date | string) {
  return new Intl.DateTimeFormat(KO_LOCALE, {
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(dateLike));
}

export function formatMonthLabel(dateLike: Date | string) {
  return new Intl.DateTimeFormat(KO_LOCALE, {
    year: 'numeric',
    month: 'long',
  }).format(new Date(dateLike));
}

export function getMonthStart(dateLike: Date | string) {
  const date = new Date(dateLike);
  date.setDate(1);
  date.setHours(0, 0, 0, 0);
  return date;
}

export function getMonthEnd(dateLike: Date | string) {
  const date = new Date(dateLike);
  date.setMonth(date.getMonth() + 1, 0);
  date.setHours(23, 59, 59, 999);
  return date;
}

export function getWeekStart(dateLike: Date | string) {
  const date = startOfDay(dateLike);
  const day = date.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  return addDays(date, diff);
}

export function getWeekEnd(dateLike: Date | string) {
  return endOfDay(addDays(getWeekStart(dateLike), 6));
}

export function getMonthGrid(dateLike: Date | string) {
  const monthStart = getMonthStart(dateLike);
  const startOffset = monthStart.getDay() === 0 ? 6 : monthStart.getDay() - 1;
  const gridStart = addDays(monthStart, -startOffset);
  return Array.from({ length: 42 }, (_, index) => addDays(gridStart, index));
}

export function getMonthKey(dateLike: Date | string) {
  const date = new Date(dateLike);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
}

export function isToday(dateLike: Date | string) {
  return isSameDay(dateLike, new Date());
}
