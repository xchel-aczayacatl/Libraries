import { GenericDropdown, LeaguesRaw, TeamsRaw } from "../models";

export const mapGenericDropdown = (leaguesRaw: LeaguesRaw, teamsRaw: TeamsRaw): GenericDropdown => {

  const seasonsMap = new Map();
  const statClassesMap = new Map();
  const teamsMap = new Map();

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

    league.stat_classes.forEach(statClass => {
      const id = parseInt(statClass.stat_class_id?.toString() || "-1");
      if (!statClassesMap.has(id)) {
        statClassesMap.set(id, {
          statClassId: id,
          statClassName: statClass.stat_class_name?.toString() || "Unnamed sc"
        });
      }
    });

  });

  teamsRaw.teams.forEach(team => {
    const id = parseInt(team.team_id?.toString() || "-1");
    if (!teamsMap.has(id)) {
      teamsMap.set(id, {
        teamId: id,
        teamName: team.team_name?.toString() || team.team_name?.toString() || "Unnamed Team"
      });
    }
   });

  const teamsOrderedMap = new Map([...teamsMap.entries()].sort((a, b) => a[1].teamName.localeCompare(b[1].teamName)));

  return {
    seasons: Array.from(seasonsMap.values()),
    statClasses: Array.from(statClassesMap.values()),
    teams: Array.from(teamsOrderedMap.values()), 
  };
}