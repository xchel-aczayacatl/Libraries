import { getApiUrl } from "../config/defaultConfig";

export const getCalendarHost = (): string => {
  const raw = getApiUrl().trim();
  const host = raw.replace(/^https?:\/\//i, '');
  return host.replace(/^api\./i, 'stats.');
};

export const buildSeasonICalUrl = ({
  leagueId,
  season,
  teamId,
}: {
  leagueId: string;
  season?: string;
  teamId?: string;
}): string => {
  const queryParams = new URLSearchParams();
  queryParams.append("format", "iCal");
  if (season) queryParams.append("season", season);
  queryParams.append("league", leagueId);
  if (teamId && teamId !== "all") queryParams.append("team", teamId);

  return `https://${getCalendarHost()}/team-cal.php?${queryParams.toString()}`;
};

export const buildGameICalUrl = (gameId: string): string => {
  const queryParams = new URLSearchParams();
  queryParams.append("format", "iCal");
  queryParams.append("game_id", gameId);

  return `https://${getCalendarHost()}/team-cal.php?${queryParams.toString()}`;
};
