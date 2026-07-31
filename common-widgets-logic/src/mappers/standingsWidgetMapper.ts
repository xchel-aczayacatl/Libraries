import { StandingsRaw, SpecialTeamsStatsRaw, StandingsWidget } from "../models";
import { doubleFormattingN } from "../utils";

export const mapStandings = (
  standingsRaw: StandingsRaw,
  specialTeamsRaw: SpecialTeamsStatsRaw
): StandingsWidget => {

  const specialTeamsMap = new Map(
    specialTeamsRaw.special_teams_stats.map(stat => [stat.team_id, stat])
  );

  const krachBit = 0x00000008;

  const showKrach = standingsRaw.standings.leagues.some(league => {
    const mask = league.stats2_mask ?? "0";
    return (parseInt(mask) & krachBit) === krachBit;
  });

  const hasLevels = standingsRaw.standings.leagues.some(
    league => league.levels.length > 0
  );

  const teams = hasLevels ? standingsRaw.standings.leagues.flatMap(league => league.levels.flatMap(level =>
    level.conferences.flatMap(conference =>
      conference.teams.map(team => {

        const teamIdStr = team.id?.toString() ?? "0";
        const teamId = parseInt(teamIdStr);
        const stat = specialTeamsMap.get(teamIdStr);

        return {
          leagueId: league.id || 0,
          leagueName: league.league_name || "",
          divisionId: level.id || 0,
          divisionName: level.level_name || "",
          conferenceId: conference.id || 0,
          conferenceName: conference.conf_name || "",
          teamId,
          teamLogo: team.smlogo || team.logo || "",
          teamName:
            team.team_name?.toString() ||
            team.name?.toString() ||
            "Unnamed Team",
          playoffFlag:
            (team.playoff_flag?.toString() || "") as 'X' | 'Y' | 'Z' | '',
          teamPlace: team.place || 0,
          gamesPlayed: team.games_played || 0,
          totalWins: parseInt(team.total_wins?.toString() || "0"),
          regularLosses: team.losses || 0,
          ties: team.ties || 0,
          otLosses: team.otlosses || 0,
          soLosses: team.so_losses || 0,
          points: team.pts || 0,
          pointsPercentage: doubleFormattingN(
            parseFloat(team.pts_pct?.toString() || "0.0"),
            2
          ),
          regularWins: team.wins || 0,
          otWins: team.otwins || 0,
          soWins: team.so_wins || 0,
          goalsFor: team.goals_for || 0,
          goalsAgainst: team.goals_against || 0,
          teamStreak: team.streak?.toString() || "",
          teamPast10Games: team.past_10?.toString() || "",
          teamPims: team.pims || 0,
          teamKrach: team.krach || 0,
          teamSOS: Number(team.strength_of_schedule ?? 0),

          powerPlayPercentage: doubleFormattingN(
            parseFloat(stat?.power_play_pct?.toString() || "0.0"),
            2
          ),

          penaltyKillPercentage: doubleFormattingN(
            parseFloat(stat?.penalty_kill_pct?.toString() || "0.0"),
            2
          )
        };

      })
    )
  )
  ) : mapFromSpecialTeams(specialTeamsRaw, standingsRaw, showKrach).teams;

  return { teams, showKrach };
};

function mapFromSpecialTeams(
  specialTeamsRaw: SpecialTeamsStatsRaw,
  standingsRaw: StandingsRaw,
  showKrach: boolean
): StandingsWidget {
  return {
    teams: specialTeamsRaw.special_teams_stats.map(stat => ({
      leagueId: standingsRaw.standings.leagues[0].id || 0,
      leagueName: standingsRaw.standings.leagues[0].league_name || "",
      divisionId: parseInt(stat.level_id ?? "0"),
      divisionName: stat.level_name ?? "",
      conferenceId: parseInt(stat.conf_id ?? "0"),
      conferenceName: stat.conf_name ?? "",
      teamId: parseInt(stat.team_id ?? "0"),
      teamName: stat.team_name ?? "Unnamed Team",
      teamLogo: stat.smlogo ?? stat.logo ?? "",
      playoffFlag: '',
      teamPlace: 0,
      gamesPlayed: parseInt(stat.games_played ?? "0"),
      totalWins: 0,
      regularLosses: 0,
      ties: 0,
      otLosses: 0,
      soLosses: 0,
      points: 0,
      pointsPercentage: 0,
      regularWins: 0,
      otWins: 0,
      soWins: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      teamStreak: "",
      teamPast10Games: "",
      teamPims: 0,
      teamKrach: 0,
      teamSOS: 0,
      powerPlayPercentage: doubleFormattingN(
        parseFloat(stat.power_play_pct ?? "0"),
        2
      ),
      penaltyKillPercentage: doubleFormattingN(
        parseFloat(stat.penalty_kill_pct ?? "0"),
        2
      )
    })),
    showKrach
  };
}