export interface PlayoffsWidget {
  type: number;
  leagueId: number;
  levelId: number;
  seasonId: number;
  leagueName: string;
  levelName: string;
  levelLabel: string;
  rounds: PlayoffRound[];
}

export interface PlayoffRound {
  id: string;
  label: string;
  matchups: PlayoffMatchup[];
}

export interface PlayoffMatchup {
  id: string;
  sequence?: number;
  label?: string;
  home: PlayoffTeam;
  away: PlayoffTeam;
  dateInfo?: string;
  results?: PlayoffResult[];
}

export interface PlayoffTeam {
  name: string;
  id?: string;
  logo?: string;
  isWinner?: boolean;
  score?: number;
}

export interface PlayoffResult {
  gameId?: string;
  formattedTime?: string;
  date?: string;
  location?: string;
  homeGoals?: number;
  awayGoals?: number;
  gameStatus?: string;
  scoresheetLink?: string;
  resultString?: string;
}
