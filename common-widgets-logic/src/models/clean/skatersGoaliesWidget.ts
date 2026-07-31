export interface SkatersGoaliesWidget {
    skaters: SkaterStats[];
    goalies: GoalieStats[];
}

export interface SkaterStats {
    playerPhoto: string;
    currentTeamId: number;
    currentTeamAb: string;
    playerName: string;
    playerId: number;
    skaterPosition: string;
    gamesPlayed: number;
    goals: number;
    assists: number;
    points: number;
    pims: number;
    ppGoals: number;
    shGoals: number;
    gwGoals: number;
    otGoals: number;
    teamStats: SkaterTeamStats[];
}

export interface GoalieStats {
    playerPhoto: string;
    currentTeamId: number;
    currentTeamAb: string;
    playerName: string;
    playerId: number;
    gamesPlayed: number;
    wins: number;
    losses: number;
    otLosses: number;
    soLosses: number;
    saves: number;
    shotsAgainst: number;
    savePercentage: number;
    goalsAgainstAverage: number;
    goalsAgainst: number;
    goals: number;
    assists: number;
    pims: number;
    teamStats: GoalieTeamStats[];
}

export interface SkaterTeamStats {
    teamAb: string;
    skaterPosition: string;
    gamesPlayed: number;
    goals: number;
    assists: number;
    points: number;
    pims: number;
    ppGoals: number;
    shGoals: number;
    gwGoals: number;
    otGoals: number;
}

export interface GoalieTeamStats {
    teamAb: string;
    gamesPlayed: number;
    wins: number;
    losses: number;
    otLosses: number;
    soLosses: number;
    saves: number;
    shotsAgainst: number;
    savePercentage: number;
    goalsAgainstAverage: number;
    goalsAgainst: number;
    goals: number;
    assists: number;
    pims: number;
}