import { DivisionDropdown, StandingsRaw } from "../models";

export const mapDivisions = (standingsRaw: StandingsRaw): DivisionDropdown => {
  const hasLevels = standingsRaw.standings.leagues.some(
    league => league.levels.length > 0
  );

  const divisions = hasLevels ? standingsRaw.standings.leagues.flatMap(league => league.levels.map(level => {
    return {
      divisionId: level.id ? level.id : 0,
      divisionName: level.level_name ?? ""
    }
  })) : []

  return { divisions };
}