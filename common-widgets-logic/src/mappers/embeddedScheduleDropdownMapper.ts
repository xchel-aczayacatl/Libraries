import { EmbeddedScheduleDropdown, LeaguesRaw } from "../models";

export const mapEmbeddedScheduleDropdown = (
  leaguesRaw: LeaguesRaw
): EmbeddedScheduleDropdown => {

  const statClassesMap = new Map();

  leaguesRaw.leagues.forEach(league => {

    league.stat_classes.forEach(statClass => {
      const id = parseInt(statClass.stat_class_id?.toString() || "-1");
      if (!statClassesMap.has(id)) {
        statClassesMap.set(id, {
          statClassId: id,
          statClassName: statClass.stat_class_name?.toString() || "Unnamed Stat Class"
        });
      }
    });

  });

  return {
    statClasses: Array.from(statClassesMap.values()),
  };
};