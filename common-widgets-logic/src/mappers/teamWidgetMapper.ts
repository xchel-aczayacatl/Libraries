import { GoaliesRaw, RosterRaw, ScheduleRaw, SkatersRaw, SpecialTeamsStatsRaw, TeamInfoRaw } from "../models";
import { TeamWidget } from "../models/clean/teamWidget";
import { sortByField } from "../utils";
import { StaffPositions } from "../utils/enums/staffPositions";
import { mapSchedule } from "./scheduleWidgetMapper";
import { mapSkatersGoalies } from "./skatersGoaliesWidgetMapper";

export const mapTeam = (
    teamInfoRaw: TeamInfoRaw,
    skatersRaw: SkatersRaw,
    goaliesRaw: GoaliesRaw,
    scheduleRaw: ScheduleRaw,
    rosterRaw: RosterRaw,
    specialTeamsRaw?: SpecialTeamsStatsRaw
): TeamWidget => {
    const teamId = parseInt(teamInfoRaw.team_id?.toString() || "-1");
    const teamName = teamInfoRaw.team_name?.toString() || "Unnamed Team";
    const teamLogo = teamInfoRaw.team_logo?.toString() || "";
    const skaterStats = ["goals", "assists", "points", "gwGoals", "ppGoals", "shGoals"];
    const skaterStatsLabels: Record<string, string> = {
        goals: "Goals",
        assists: "Assists",
        points: "Points",
        gwGoals: "Game-Winning Goals",
        ppGoals: "Powerplay Goals",
        shGoals: "Shorthanded Goals"
    };
    const goalieStats = ["wins", "goalsAgainstAverage", "savePercentage", "shutouts", "saves", "gamesPlayed"];
    const goalieStatsLabels: Record<string, string> = {
        wins: "Wins",
        goalsAgainstAverage: "GAA",
        savePercentage: "Save %", 
        shutouts: "Shutouts",
        saves: "Saves",
        gamesPlayed: "Games Played"
    };

    const schedule = mapSchedule(scheduleRaw);

    const skaters = Array.from(rosterRaw.players.filter(player => player.position !== "G" && player.coach !== "1").map(player => ({
        playerId: parseInt(player.player_id?.toString() || "-1"),
        playerJersey: parseInt(player.jersey?.toString() || "0"),
        playerName: player.player_name?.toString() || "Unnamed Skater",
        playerPhoto: player.player_image?.toString() || "",
        position: player.plays?.toString() || "",
        shootingHand: player.shoots?.toString() || "",
        playerHeight: (player.heightft?.toString() || "") + (player.heightin?.toString() || "") || "--",
        playerWeight: isNaN(parseInt(player.weight?.toString() || "0")) ? 0 : parseInt(player.weight?.toString() || "0"),
        dateOfBirth: player.birthdate?.toString() || "",
        birthPlace: (player.display_hometown?.toString()+ ", " || "") + (player.country_name?.toString() || "") || "--"
    })));

    const goalies = Array.from(rosterRaw.players.filter(player => player.position === "G").map(player => ({
        playerId: parseInt(player.player_id?.toString() || "-1"),
        playerJersey: parseInt(player.jersey?.toString() || "0"),
        playerName: player.player_name?.toString() || "Unnamed Goalie",
        playerPhoto: player.player_image?.toString() || "",
        position: player.plays?.toString() || "",
        catchingHand: player.catches?.toString() || "",
        playerHeight: (player.heightft?.toString() || "") + (player.heightin?.toString() || "") || "--",
        playerWeight: isNaN(parseInt(player.weight?.toString() || "0")) ? 0 : parseInt(player.weight?.toString() || "0"),
        dateOfBirth: player.birthdate?.toString() || "",
        birthPlace: (player.display_hometown?.toString()+ ", " || "") + (player.country_name?.toString() || "") || "--"
    })));

    const skatersGoaliesStats = mapSkatersGoalies(skatersRaw, goaliesRaw);

    const teamSkaterLeaders = Array.from(skaterStats.map(stat => {
        const statLeader = sortByField(skatersGoaliesStats.skaters, stat as keyof typeof skatersGoaliesStats.skaters[number], 'desc')[0];
        return {
            stat,
            statLabel: skaterStatsLabels[stat],
            playerName: statLeader?.playerName?.toString() || "Unknown Player",
            playerPhoto: statLeader?.playerPhoto?.toString() || "",
            playerId: parseInt(statLeader?.playerId?.toString() || "-1"),
            value: parseInt(statLeader?.[stat as keyof typeof statLeader]?.toString() || "0")
        };
    }));

    const teamGoalieLeaders = Array.from(goalieStats.map(stat => {
        const statLeader = sortByField(skatersGoaliesStats.goalies, stat as keyof typeof skatersGoaliesStats.goalies[number], stat === "goalsAgainstAverage" ? 'asc' : 'desc')[0];
        return {
            stat,
            statLabel: goalieStatsLabels[stat],
            playerName: statLeader?.playerName?.toString() || "Unknown Player",
            playerPhoto: statLeader?.playerPhoto?.toString() || "",
            playerId: parseInt(statLeader?.playerId?.toString() || "-1"),
            value: parseFloat(statLeader?.[stat as keyof typeof statLeader]?.toString() || "0")
        };
    }));

    let specialStats = {
            ppPct: 0,
            ppPctPlace: 0,
            pkPct: 0,
            pkPctPlace: 0,
            ppGoals: 0,
            ppGoalsPlace: 0,
            shGoals: 0,
            shGoalsPlace: 0
        };

    

    if (specialTeamsRaw && specialTeamsRaw.special_teams_stats.length > 0) {
        specialStats = {
            ppPct: parseFloat(specialTeamsRaw.special_teams_stats[0].power_play_pct?.toString() || "0"),
            ppPctPlace: parseInt(specialTeamsRaw.special_teams_stats[0].power_play_pct_place?.toString() || "0"),
            pkPct: parseFloat(specialTeamsRaw.special_teams_stats[0].penalty_kill_pct?.toString() || "0"),
            pkPctPlace: parseInt(specialTeamsRaw.special_teams_stats[0].penalty_kill_pct_place?.toString() || "0"),
            ppGoals: parseInt(specialTeamsRaw.special_teams_stats[0].power_play_goals?.toString() || "0"),
            ppGoalsPlace: parseInt(specialTeamsRaw.special_teams_stats[0].power_play_goals_place?.toString() || "0"),
            shGoals: parseInt(specialTeamsRaw.special_teams_stats[0].penalty_kill_goals?.toString() || "0"),
            shGoalsPlace: parseInt(specialTeamsRaw.special_teams_stats[0].penalty_kill_goals_place?.toString() || "0")
        };
    }

    const staff = rosterRaw.players.filter(player => Object.keys(StaffPositions).includes(player.position as StaffPositions)).map(player => ({
        staffName: player.player_name?.toString() || "Unnamed Staff",
        staffPhoto: player.player_image?.toString() || "",
        position: StaffPositions[player.position as keyof typeof StaffPositions] || ""
    }));

    return {
        teamId,
        teamName,
        teamLogo,
        teamSkaterLeaders,
        teamGoalieLeaders,
        schedule,
        skaters,
        goalies,
        skatersGoaliesStats,
        specialTeamsStats: specialStats,
        staff
    }
}
