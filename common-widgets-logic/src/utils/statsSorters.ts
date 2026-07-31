type SortDirection = 'asc' | 'desc'

function sortBy<T>(
  items: T[],
  compareFn: (a: T, b: T) => number,
  direction: SortDirection = 'asc'
): T[] {
  const sorted = [...items].sort(compareFn)
  return direction === 'desc' ? sorted.reverse() : sorted
}

export function sortByField<T, K extends keyof T>(
  items: T[],
  field: K,
  direction: SortDirection = 'asc'
): T[] {
  return sortBy(
    items,
    (a, b) => {
      if (a[field] < b[field]) return -1
      if (a[field] > b[field]) return 1
      return 0
    },
    direction
  )
}

export function getPeriodOrder(p: string) {
  if (/^\d+$/.test(p)) {
    return { group: 0, value: Number(p) };
  }

  if (/^OT\d+$/.test(p)) {
    return { group: 1, value: Number(p.slice(2)) };
  }

  if (p === "SO") {
    return { group: 2, value: 0 };
  }

  return { group: 3, value: 0 };
}

export function orderPeriods(periods: string[]) {
  const regular = periods
    .filter(p => /^\d+$/.test(p))
    .sort((a, b) => getPeriodOrder(a).value - getPeriodOrder(b).value);

  const overtime = periods
    .filter(p => /^OT\d+$/.test(p))
    .sort((a, b) => Number(a.slice(2)) - Number(b.slice(2)));

  const shootout = periods.filter(
    p => p === "SO"
  );

  const total = periods.filter(
    p => p.toLowerCase() === "total"
  );

  return [
    ...regular,
    ...overtime,
    ...shootout,
    ...total
  ];
}
