import { ScheduleRaw, GameCenterRaw, ScoreboardWidget } from "../models";
import { gameStatus } from "../utils/enums/gameStatus";
import { formatDate, getPeriodOrder, timeToSeconds } from "../common-logic";

export const mapScoreboard = (scheduleRaw: ScheduleRaw, scheduleGames: GameCenterRaw[]): ScoreboardWidget => {
  const scheduleDataMap = scheduleRaw.games.map((game) => ({
    gameId: parseInt(game.game_id?.toString() || "0"),
    gameDate: formatDate(game.date?.toString() || "Unknown Date"),
    gameLocation: game.location?.toString() || "Unavailable Location",
    gameStatus: game.game_status?.toString()?.toUpperCase() as gameStatus || gameStatus.NOT_STARTED,
    gameResult: game.result_string?.toString() || "",
    awayScore: parseInt(game.away_goals?.toString() || "0"),
    homeScore: parseInt(game.home_goals?.toString() || "0"),
    scoresheetLink: game.scoresheet_link?.toString() || ""
  }));

  const gamesDataMap = scheduleGames.reduce((acc, gameCenter) => {
    const gameInfo = gameCenter.game_center.game_info;
    const liveData = gameCenter.game_center.live;
    const eventsByPeriod = liveData?.events ? Object.entries(liveData?.events) : [];
    const orderedEventsByPeriod = eventsByPeriod.sort(([a], [b]) => {
      const A = getPeriodOrder(a);
      const B = getPeriodOrder(b);
      if (A.group !== B.group) return A.group - B.group;
      return A.value - B.value;
    }).map(([period, events]) => ({
      period,
      events: events.sort((a, b) => timeToSeconds(a.time_in.toString()) - timeToSeconds(b.time_in.toString()))
    }));
    const miscSummary = liveData?.misc_summary ? {
      homePim: liveData.misc_summary.home_pim || 0,
      homePenalties: liveData.misc_summary.home_penalties || 0,
      homePts: liveData.misc_summary.home_pts || 0,
      awayPim: liveData.misc_summary.away_pim || 0,
      awayPenalties: liveData.misc_summary.away_penalties || 0,
      awayPts: liveData.misc_summary.away_pts || 0,
      homePp: liveData.misc_summary.home_pp || 0,
      homePpg: liveData.misc_summary.home_ppg || 0,
      awayPp: liveData.misc_summary.away_pp || 0,
      awayPpg: liveData.misc_summary.away_ppg || 0
    } : {
      homePim: 0,
      homePenalties: 0,
      homePts: 0,
      awayPim: 0,
      awayPenalties: 0,
      awayPts: 0,
      homePp: 0,
      homePpg: 0,
      awayPp: 0,
      awayPpg: 0
    };

    gameInfo.alias ? acc[gameInfo.alias] = {
      gameId: parseInt(gameInfo.alias?.toString() || "0"),
      homeTeam: gameInfo.home_name?.toString() || "Home Team",
      homeTeamId: parseInt(gameInfo.home_id?.toString() || "0"),
      homeTeamAb: gameInfo.home_ab?.toString() || "",
      awayTeam: gameInfo.away_name?.toString() || "Away Team",
      awayTeamId: parseInt(gameInfo.away_id?.toString() || "0"),
      awayTeamAb: gameInfo.away_ab?.toString() || "",
      homeLogo: gameInfo.home_logo?.toString() || "",
      awayLogo: gameInfo.away_logo?.toString() || "",
      homeGoalsSummary: liveData?.goal_summary?.home_goals || {},
      awayGoalsSummary: liveData?.goal_summary?.away_goals || {},
      homeShotsSummary: liveData?.shot_summary?.home_shots || {},
      awayShotsSummary: liveData?.shot_summary?.away_shots || {},
      miscSummary,
      homeGoals: orderedEventsByPeriod.flatMap(({period, events}) =>
        events.filter(event => event.team_id === gameInfo.home_id && event.type === "goal").map(goal => ({
          playerName: goal.goal_player_name,
          time: goal.time,
          period
        }))
      ) || [],
      awayGoals: orderedEventsByPeriod.flatMap(({period, events}) =>
        events.filter(event => event.team_id === gameInfo.away_id && event.type === "goal").map(goal => ({
          playerName: goal.goal_player_name,
          time: goal.time,
          period
        }))
      ) || [],
      boxscoreLink: gameInfo.boxscore_url?.toString() || ""
    } : acc;
    return acc;
  }, {} as Record<string, any>);

  const gamesScoreboard = scheduleDataMap.map((game) => ({
    ...game,
    ...gamesDataMap[game.gameId]
  }));

  return { gamesScoreboard };
};