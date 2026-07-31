export interface SpecialTeamsWidget {
    specialTeamsStats: Stats[];
}

export interface Stats {
    leagueId: number;
    leagueName: string;
    divisionId: number;
    divisionName: string;
    conferenceId: number;
    conferenceName: string;
    teamId: number;
    teamLogo: string;
    teamName: string;
    gamesPlayed: number;
    powerPlayOpportunities: number;
    powerPlayGoals: number;
    powerPlayGoalsAgainst: number;
    powerPlayPercentage: number;
    penaltyKills: number;
    penaltyKillGoals: number;
    penaltyKillGoalsAgainst: number;
    penaltyKillPercentage: number;
}