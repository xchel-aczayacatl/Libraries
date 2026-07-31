import { LeaguesRaw, StandingsRaw, ScheduleDropdown } from "../models";
import { sortByField } from "../utils";

export const mapScheduleDropdown = (
  leaguesRaw: LeaguesRaw,
  standingsRaw: StandingsRaw
): ScheduleDropdown => {

  const seasonsMap = new Map();
  const statClassesMap = new Map();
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

  standingsRaw.standings.leagues.forEach(league =>
    league.levels.forEach(level =>
      level.conferences.forEach(conference =>
        conference.teams.forEach(team => {
          const id = parseInt(team.id?.toString() || "-1");
          if (!teamsMap.has(id)) {
            teamsMap.set(id, {
              teamId: id,
              teamName: team.team_name?.toString() || team.name?.toString() || "Unnamed Team"
            });
          }
        })
      )
    )
  );

  teamsOrderedMap = sortByField(Array.from(teamsMap.values()), "teamName").reduce((map, team) => {
    map.set(team.teamId, team);
    return map;
  }, new Map());

  return {
    seasons: Array.from(seasonsMap.values()),
    statClasses: Array.from(statClassesMap.values()),
    teams: Array.from(teamsOrderedMap.values())
  };
};