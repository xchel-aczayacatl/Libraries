import { SpecialTeamsStatsRaw, StandingsRaw } from "../models";
import { SpecialTeamsWidget } from "../models/clean/specialTeamsWidget";
import { doubleFormattingN } from "../utils";


export const mapSpecialTeams = (specialTeamsRaw: SpecialTeamsStatsRaw, standingsRaw: StandingsRaw): SpecialTeamsWidget => {
  const specialTeamsMap = new Map(
    specialTeamsRaw.special_teams_stats.map(stat => [stat.team_id, stat])
  );

  const hasLevels = standingsRaw.standings.leagues.some(
    league => league.levels.length > 0
  );

  const specialTeamsStats = hasLevels ? standingsRaw.standings.leagues.flatMap(league =>
    league.levels.flatMap(level =>
      level.conferences.flatMap(conference =>
        conference.teams.map(team => {
          const teamIdStr = team.id?.toString() ?? "0";
          const stat = specialTeamsMap.get(teamIdStr);

          return {
            leagueId: league.id || 0,
            leagueName: league.league_name || "",
            divisionId: level.id || 0,
            divisionName: level.level_name || "",
            conferenceId: conference.id || 0,
            conferenceName: conference.conf_name || "",
            teamId: parseInt(teamIdStr),
            teamName: team.team_name?.toString() || team.name?.toString() || "Unnamed Team",
            teamLogo: team.smlogo || team.logo || "",
            gamesPlayed: team.games_played || 0,
            powerPlayOpportunities: parseInt(stat?.power_play_opps?.toString() || "0"),
            powerPlayGoals: parseInt(stat?.power_play_goals?.toString() || "0"),
            powerPlayGoalsAgainst: parseInt(stat?.power_play_ga?.toString() || "0"),
            powerPlayPercentage: doubleFormattingN(
              parseFloat(stat?.power_play_pct?.toString() || "0.0"),
              2
            ),
            penaltyKills: parseInt(stat?.penalty_kills?.toString() || "0"),
            penaltyKillGoals: parseInt(stat?.penalty_kill_goals?.toString() || "0"),
            penaltyKillGoalsAgainst: parseInt(stat?.penalty_kill_ga?.toString() || "0"),
            penaltyKillPercentage: doubleFormattingN(
              parseFloat(stat?.penalty_kill_pct?.toString() || "0.0"),
              2
            )
          };
        })
      )
    )
  ) : mapFromSpecialTeams(specialTeamsRaw, standingsRaw).specialTeamsStats;

  return { specialTeamsStats };
}

function mapFromSpecialTeams(
  specialTeamsRaw: SpecialTeamsStatsRaw,
  standingsRaw: StandingsRaw
): SpecialTeamsWidget {

  const league = standingsRaw.standings.leagues[0];

  return {
    specialTeamsStats: specialTeamsRaw.special_teams_stats.map(stat => ({
      leagueId: league?.id ?? 0,
      leagueName: league?.league_name ?? "",

      divisionId: parseInt(stat.level_id ?? "0"),
      divisionName: stat.level_name ?? "",

      conferenceId: parseInt(stat.conf_id ?? "0"),
      conferenceName: stat.conf_name ?? "",

      teamId: parseInt(stat.team_id ?? "0"),
      teamName: stat.team_name ?? "Unnamed Team",
      teamLogo: stat.smlogo ?? stat.logo ?? "",
      gamesPlayed: parseInt(stat.games_played ?? "0"),

      powerPlayOpportunities: parseInt(stat.power_play_opps ?? "0"),
      powerPlayGoals: parseInt(stat.power_play_goals ?? "0"),
      powerPlayGoalsAgainst: parseInt(stat.power_play_ga ?? "0"),

      powerPlayPercentage: doubleFormattingN(
        parseFloat(stat.power_play_pct ?? "0"),
        2
      ),

      penaltyKills: parseInt(stat.penalty_kills ?? "0"),
      penaltyKillGoals: parseInt(stat.penalty_kill_goals ?? "0"),
      penaltyKillGoalsAgainst: parseInt(stat.penalty_kill_ga ?? "0"),

      penaltyKillPercentage: doubleFormattingN(
        parseFloat(stat.penalty_kill_pct ?? "0"),
        2
      )
    }))
  }
}