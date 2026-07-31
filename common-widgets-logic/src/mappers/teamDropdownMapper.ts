import { LeaguesRaw, TeamDropdown, TeamsRaw } from "../models";
import { sortByField } from "../utils";

export const mapTeamDropdown = (
  leaguesRaw: LeaguesRaw,
  teamsRaw: TeamsRaw
): TeamDropdown => {

  const seasonsMap = new Map();
  const teamsMap = new Map();
  let teamsOrderedMap = new Map();

  leaguesRaw.leagues.forEach(league => {

    league.seasons.forEach(season => {
      const id = parseInt(season.season_id?.toString() || "-1");
      if (!seasonsMap.has(id)) {
        seasonsMap.set(id, {
          seasonId: id,
          seasonName: season.season_name?.toString() || "Unnamed Season"
        });
      }
    });

  });

  teamsRaw.teams.forEach(team => {
    const id = parseInt(team.team_id?.toString() || "-1");
    if (!teamsMap.has(id)) {
      teamsMap.set(id, {
        teamId: id,
        teamName: team.team_name?.toString() || "Unnamed Team"
      });
    }
  })

  teamsOrderedMap = sortByField(Array.from(teamsMap.values()), "teamName").reduce((map, team) => {
    map.set(team.teamId, team);
    return map;
  }, new Map());

  return {
    seasons: Array.from(seasonsMap.values()),
    teams: Array.from(teamsOrderedMap.values())
  };
};