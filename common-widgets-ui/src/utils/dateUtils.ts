export function addMonths(date: Date, amount: number) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + amount);
  return d;
}

export function isSameDay(a?: Date, b?: Date) {
  if (!a || !b) return false;
  return a.toDateString() === b.toDateString();
}

export function isBetween(date: Date, start?: Date, end?: Date) {
  if (!start || !end) return false;
  return date >= start && date <= end;
}

export function isDisabled(date: Date, min?: Date, max?: Date) {
  if (min && date < min) return true;
  if (max && date > max) return true;
  return false;
}

export function getCalendarDays(month: Date) {
  const start = new Date(month.getFullYear(), month.getMonth(), 1);
  const startDay = start.getDay();

  const offset = (startDay + 6) % 7;

  const days: Date[] = [];

  for (let i = -offset; i < 42 - offset; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    days.push(d);
  }

  return days;
}