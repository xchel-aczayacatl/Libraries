import { ScheduleRaw, ScheduleWidget } from "../models";
import { gameStatus } from "../utils/enums/gameStatus";
import { formatDate } from "../common-logic";

export const mapSchedule = (scheduleRaw: ScheduleRaw): ScheduleWidget => {
    const gamesSchedule = scheduleRaw.games.map((game) => ({
        gameId: parseInt(game.game_id?.toString() || "0"),
        gameDate: formatDate(game.date?.toString() || "Unknown Date"),
        gameLocation: game.location?.toString() || "Unavailable Location",
        awayTeamId: parseInt(game.away_id?.toString() || "0"),
        awayTeamLogo: game.away_smlogo?.toString() || "",
        awayTeamName: game.away_team?.toString() || game.away_ab?.toString() || "Away Team",
        awayGoals: parseInt(game.away_goals?.toString() || "0"),
        homeTeamId: parseInt(game.home_id?.toString() || "0"),
        homeTeamLogo: game.home_smlogo?.toString() || "",
        homeTeamName: game.home_team?.toString() || game.home_ab?.toString() || "Home Team",
        homeGoals: parseInt(game.home_goals?.toString() || "0"),
        gameStatus: game.game_status?.toString()?.toUpperCase() as gameStatus || gameStatus.NOT_STARTED,
        gameTime: game.formatted_time?.toString() || "",
        gameResult: game.result_string?.toString() || "",
        scoresheetLink: game.scoresheet_link?.toString() || "",
        livestreamLink: game.live_stream?.toString() || ""
    }));

    return { gamesSchedule };
};