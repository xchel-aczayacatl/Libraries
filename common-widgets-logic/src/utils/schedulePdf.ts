import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { ScheduleFilters } from '../models/clean/scheduleFilters';
import { gameSchedule } from '../models/clean/scheduleWidget';

type Game = gameSchedule;

function prettyDate(ymd: string | undefined): string {
  if (!ymd) return '-';
  try {
    const parts = ymd.split('-');
    if (parts.length === 3) {
      return `${parts[1]}/${parts[2]}/${parts[0]}`;
    }

    const dt = new Date(ymd);
    if (isNaN(dt.getTime())) return ymd;
    return `${(dt.getMonth() + 1).toString().padStart(2, '0')}/${dt.getDate().toString().padStart(2, '0')}/${dt.getFullYear()}`;
  } catch (_) {
    return ymd;
  }
}

function dateRange(games: Game[]): string {
  if (games.length === 0) return '-';
  const dates = games
    .map(g => g.gameDate)
    .filter((d): d is string => d !== undefined)
    .sort();
  if (dates.length === 0) return '-';
  return `${prettyDate(dates[0])} - ${prettyDate(dates[dates.length - 1])}`;
}

function filtersLine(
  leagueName: string,
  teamName: string,
  filters: ScheduleFilters,
  count: number
): string {
  const parts: string[] = [
    `League: ${leagueName}`,
    `Team: ${teamName}`,
    `Games: ${count}`,
  ];

  if (filters.from || filters.to) {
    parts.push(
      `Range: ${filters.from ? prettyDate(filters.from) : "…"} - ${filters.to ? prettyDate(filters.to) : "…"}`
    );
  }
  if (filters.homeAway && filters.homeAway !== 'ALL') {
    parts.push(`Home/Away: ${filters.homeAway}`);
  }
  if (filters.gtypes && filters.gtypes.length > 0) {
    parts.push(`Type: ${filters.gtypes.join(", ")}`);
  }
  if (filters.opponents && filters.opponents.length > 0) {
    parts.push(`Opponents: ${filters.opponents.join(", ")}`);
  }

  return parts.join('  |  ');
}

function safeDashes(s: string): string {
  return s.replace(/[\u2013\u2014]/g, '-');
}

export function buildSchedulePdf({
  games,
  teamName,
  leagueName,
  filters,
}: {
  games: Game[];
  teamName: string;
  leagueName: string;
  filters: ScheduleFilters;
}): Blob {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4'
  });

  const fileTitle = safeDashes(`${teamName} - Schedule (${leagueName})`);
  const filtersText = filtersLine(leagueName, teamName, filters, games.length);
  const coverageText = `Coverage: ${dateRange(games)}`;

  const now = new Date();
  const generatedAt = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

  const headers = ['Date', 'Time', 'Home', 'Away', 'Venue', 'Status'];
  const data = games.map(g => [
    prettyDate(g.gameDate),
    g.gameTime || '-',
    g.homeTeamName || '-',
    g.awayTeamName || '-',
    g.gameLocation || '-',
    g.gameStatus || '-'
  ]);

  autoTable(doc, {
    head: [headers],
    body: data,
    startY: 80,
    margin: { top: 80, left: 24, right: 24, bottom: 40 },
    headStyles: {
      fillColor: [100, 100, 100],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      halign: 'left',
      cellPadding: 6,
    },
    bodyStyles: {
      fontSize: 10,
      halign: 'left',
      cellPadding: 6,
    },
    columnStyles: {
      0: { cellWidth: 65 },
      1: { cellWidth: 70 },
      2: { cellWidth: 'auto' },
      3: { cellWidth: 'auto' },
      4: { cellWidth: 'auto' },
      5: { cellWidth: 'auto' },
    },
    styles: {
      lineColor: [200, 200, 200],
      lineWidth: 0.5,
    },
    didDrawPage: (dataObj) => {

      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.text(fileTitle, 24, 40);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 100, 100);
      doc.text(filtersText, 24, 55);

      doc.text(coverageText, 24, 68);

      doc.setLineWidth(0.6);
      doc.setDrawColor(0, 0, 0);
      doc.line(24, 72, doc.internal.pageSize.width - 24, 72);

      const pageCurrent = dataObj.pageNumber;
      doc.setFontSize(9);
      doc.text(`Generated: ${generatedAt}`, 24, doc.internal.pageSize.height - 20);

      const pageString = `Page ${pageCurrent}`;
      doc.text(pageString, doc.internal.pageSize.width - 24 - doc.getTextWidth(pageString), doc.internal.pageSize.height - 20);
    }
  });

  return doc.output('blob');
}
