import { gameStatus } from "../../utils/enums/gameStatus";

export interface ScheduleWidget {
    gamesSchedule: gameSchedule[];
}

export interface gameSchedule {
    gameId: number;
    gameDate: string;
    gameLocation: string;
    awayTeamId: number;
    awayTeamLogo: string;
    awayTeamName: string;
    awayGoals: number;
    homeTeamId: number;
    homeTeamLogo: string;
    homeTeamName: string;
    homeGoals: number;
    gameStatus: gameStatus;
    gameTime: string;
    gameResult: string;
    scoresheetLink?: string;
    livestreamLink?: string;
}