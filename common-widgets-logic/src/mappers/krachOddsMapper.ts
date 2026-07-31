import { KrachOddsWidget } from "../models/clean/krachOddsWidget"
import { KrachOddsRaw } from "../models/raw/krachOddsRaw"

export const mapKrachOdds = (krachOddsRaw: KrachOddsRaw): KrachOddsWidget => {
  const odds = krachOddsRaw.odds || {};
  const winProbabilities = krachOddsRaw.teams?.map(team => ({
    teamId: team.team_id ?? -1,
    teamName: team.team_name ?? '',
    smLogo: team.smlogo ?? '',
    krach: team.krach ?? 0,
    odds: team.team_id ? (odds[team.team_id] || {}) : {},
  }))
  return {
    teams: winProbabilities ?? []
  }
}