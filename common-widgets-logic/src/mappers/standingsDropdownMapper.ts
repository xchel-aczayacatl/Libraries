import { LeaguesRaw, StandingsDropdown } from "../models";

export const mapStandingsDropdown = (
  leaguesRaw: LeaguesRaw
): StandingsDropdown => {

  const seasonsMap = new Map();
  const statClassesMap = new Map();

  leaguesRaw.leagues.forEach(league => {

    league.seasons.forEach(season => {
      const id = parseInt(season.season_id?.toString() || "0");
      if (!seasonsMap.has(id)) {
        seasonsMap.set(id, {
          seasonId: id,
          seasonName: season.season_name?.toString() || "Unnamed Season"
        });
      }
    });

    league.stat_classes.forEach(statClass => {
      const id = parseInt(statClass.stat_class_id?.toString() || "0");
      if (!statClassesMap.has(id)) {
        statClassesMap.set(id, {
          statClassId: id,
          statClassName: statClass.stat_class_name?.toString() || "Unnamed sc"
        });
      }
    });

  });

  return {
    seasons: Array.from(seasonsMap.values()),
    statClasses: Array.from(statClassesMap.values())
  };
};