const dateFormats = {
  defaultDate: {
    day: "2-digit",
    month: "short",
    year: "numeric",
  },

  shortDate: {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
  },

  withWeekday: {
    day: "2-digit",
    month: "short",
    year: "numeric",
    weekday: "short",
  },

  longDate: {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  },
} as const;

type DateFormat = keyof typeof dateFormats;

export const doubleFormattingN = (value: string | number, nformat: number): number => {
    let parsedStat: number = (typeof value === 'number') ? value : parseFloat(value);
    if (Number.isNaN(parsedStat)) return 0.0;
    if (nformat < 0) return parseFloat(parsedStat.toFixed(-nformat));
    return parseFloat(parsedStat.toFixed(nformat));
}

export const formatDate = (value: string | number | Date): string => {
  const date = value instanceof Date ? value : new Date(value);
  if (isNaN(date.getTime())) return '--/--/--';
  return date.toLocaleString('en-US', {
    timeZone: 'UTC',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}


export const heightFormatting = (heightMain: string, heightSecondary?: string): string => {
    const defaultReturn = '--';
    if (heightSecondary) {
        const heightFt: number = parseInt(heightMain);
        const heightIn: number = parseInt(heightSecondary);
        if (Number.isNaN(heightFt) || Number.isNaN(heightIn)) return defaultReturn;
        return heightMain + '\'' + heightSecondary + '\"';
    }
    if (heightMain.includes('.')) {
        let splittedHeight: string[] = heightMain.split('.', 2);
        const parsedHeightFt: number = parseInt(splittedHeight[0]);
        const parsedHeightIn: number = parseInt(splittedHeight[1]);
        if (parsedHeightIn > 11 || Number.isNaN(parsedHeightIn) || Number.isNaN(parsedHeightFt)) {
            return defaultReturn;
        }
        return splittedHeight[0] + '\'' + splittedHeight[1] + '\"';
    }
    if (heightMain == '') return defaultReturn;
    return heightMain;
}

export const formatCalendarDate = (date: Date, format: DateFormat = 'defaultDate') => {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    ...dateFormats[format]
  }).format(date);
}

export const formatCalendarDateRange = (range?: { start?: Date; end?: Date }) => {
  if (!range?.start) return "Select range";

  if (!range.end) return formatCalendarDate(range.start);

  return `${formatCalendarDate(range.start)} - ${formatCalendarDate(range.end)}`;
}

export const timeToSeconds = (time: string) => {
  const [min, sec] = time.split(":").map(Number)
  return min * 60 + sec
}