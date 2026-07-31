import { gameStatus } from "../../utils/enums/gameStatus";

export interface ScoreboardWidget {
  gamesScoreboard: gameScoreboard[];
}

interface gameScoreboard {
  gameId: string;
  gameStatus: gameStatus;
  gameDate: string;
  gameLocation: string;
  gameResult: string;
  homeTeam: string;
  homeTeamId: number;
  homeTeamAb: string;
  awayTeam: string;
  awayTeamId: number;
  awayTeamAb: string;
  homeScore: number;
  awayScore: number;
  homeLogo: string;
  awayLogo: string;
  homeGoalsSummary: Record<string, number>;
  awayGoalsSummary: Record<string, number>;
  homeShotsSummary: Record<string, number>;
  awayShotsSummary: Record<string, number>;
  miscSummary: miscSummary;
  homeGoals: goal[];
  awayGoals: goal[];
  scoresheetLink: string;
  boxscoreLink: string;
}

interface miscSummary {
  homePim: number;
  homePenalties: number;
  homePts: number;
  awayPim: number;
  awayPenalties: number;
  awayPts: number;
  homePp: number;
  homePpg: number;
  awayPp: number;
  awayPpg: number;
}

interface goal {
  teamName: string;
  playerName: string;
  time: string;
  period: string;
}