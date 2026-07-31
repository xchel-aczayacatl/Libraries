import { SkatersRaw, GoaliesRaw } from "../models";
import { SkatersGoaliesWidget } from "../models/clean/skatersGoaliesWidget";

export const mapSkatersGoalies = (
    skatersRaw: SkatersRaw,
    goaliesRaw: GoaliesRaw
): SkatersGoaliesWidget => {
    const skatersMap = new Map();
    const goaliesMap = new Map();

    skatersRaw.skaters.forEach(skater => {
        if (!skatersMap.has(skater.player_id)) {
            skatersMap.set(skater.player_id, {
                playerPhoto: skater.player_image?.toString() || "",
                playerId: parseInt(skater.player_id?.toString() || "-1"),
                playerName: skater.player_name?.toString() || "Unnamed Skater",
                playerPosition: skater.plays?.toString() || "",
                currentTeamAb: skater.team_ab?.toString() || "",
                currentTeamId: skater.teams.find(team => team.team_ab === skater.team_ab)?.team_id ? parseInt(skater.teams.find(team => team.team_ab === skater.team_ab)?.team_id?.toString() || "-1") : -1,
                gamesPlayed: parseInt(skater.games_played?.toString() || "0"),
                goals: parseInt(skater.goals?.toString() || "0"),
                assists: parseInt(skater.assists?.toString() || "0"),
                points: parseInt(skater.points?.toString() || "0"),
                pims: parseInt(skater.pims?.toString() || "0"),
                ppGoals: parseInt(skater.ppg?.toString() || "0"),
                shGoals: parseInt(skater.shg?.toString() || "0"),
                gwGoals: parseInt(skater.gwg?.toString() || "0"),
                otGoals: parseInt(skater.otg?.toString() || "0"),
                teamStats: skater.teams?.map(team => ({
                    teamAb: team.team_ab?.toString() || "",
                    skaterPosition: team.position?.toString() || "",
                    gamesPlayed: parseInt(team.games_played?.toString() || "0"),
                    goals: parseInt(team.goals?.toString() || "0"),
                    assists: parseInt(team.assists?.toString() || "0"),
                    points: parseInt(team.points?.toString() || "0"),
                    pims: parseInt(team.pims?.toString() || "0"),
                    ppGoals: parseInt(team.ppg?.toString() || "0"),
                    shGoals: parseInt(team.shg?.toString() || "0"),
                    gwGoals: parseInt(team.gwg?.toString() || "0"),
                    otGoals: parseInt(team.otg?.toString() || "0")
                }))
            });
        }
    });

    goaliesRaw.goalies.forEach(goalie => {
        if (!goaliesMap.has(goalie.player_id)) {
            goaliesMap.set(goalie.player_id, {
                playerPhoto: goalie.player_image?.toString() || "",
                playerId: parseInt(goalie.player_id?.toString() || "-1"),
                playerName: goalie.player_name?.toString() || "Unnamed Goalie",
                playerPosition: goalie.position?.toString() || "",
                currentTeamAb: goalie.team_ab?.toString() || "",
                currentTeamId: parseInt(goalie.team_id?.toString() || "-1"),
                gamesPlayed: parseInt(goalie.games_played?.toString() || "0"),
                wins: parseInt(goalie.wins?.toString() || "0"),
                losses: parseInt(goalie.losses?.toString() || "0"),
                otLosses: parseInt(goalie.ot_losses?.toString() || "0"),
                soLosses: parseInt(goalie.so_losses?.toString() || "0"),
                saves: parseInt(goalie.saves?.toString() || "0"),
                shotsAgainst: parseInt(goalie.shots_against?.toString() || "0"),
                savePercentage: parseFloat(goalie.save_pct?.toString() || "0"),
                goalsAgainstAverage: parseFloat(goalie.goals_against_ave?.toString() || "0"),
                goalsAgainst: parseInt(goalie.goals_against?.toString() || "0"),
                goals: parseInt(goalie.goals?.toString() || "0"),
                assists: parseInt(goalie.assists?.toString() || "0"),
                pims: parseInt(goalie.pims?.toString() || "0"),
                shutouts: parseInt(goalie.shutouts?.toString() || "0"),
                teamStats: goalie.teams?.map(team => ({
                    teamAb: team.team_ab?.toString() || "",
                    gamesPlayed: parseInt(team.games_played?.toString() || "0"),
                    wins: parseInt(team.wins?.toString() || "0"),
                    losses: parseInt(team.losses?.toString() || "0"),
                    otLosses: parseInt(team.ot_losses?.toString() || "0"),
                    soLosses: parseInt(team.so_losses?.toString() || "0"),
                    saves: parseInt(team.saves?.toString() || "0"),
                    shotsAgainst: parseInt(team.shots_against?.toString() || "0"),
                    savePercentage: parseFloat(team.save_pct?.toString() || "0"),
                    goalsAgainstAverage: parseFloat(team.goals_against_ave?.toString() || "0"),
                    goalsAgainst: parseInt(team.goals_against?.toString() || "0"),
                    goals: parseInt(team.goals?.toString() || "0"),
                    assists: parseInt(team.assists?.toString() || "0"),
                    pims: parseInt(team.pims?.toString() || "0")
                }))
            });
        }
    });

    return {
        skaters: Array.from(skatersMap.values()),
        goalies: Array.from(goaliesMap.values())
    }
}