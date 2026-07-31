export interface StandingsWidget {
    teams: team[];
    showKrach: boolean;
}

export interface team {
    leagueId: number;
    leagueName: string;
    divisionId: number;
    divisionName: string;
    conferenceId: number;
    conferenceName: string;
    teamId: number;
    teamLogo: string;
    teamName: string;
    playoffFlag: 'X' | 'Y' | 'Z' | '';
    teamPlace: number;
    gamesPlayed: number;
    totalWins: number;
    regularLosses: number;
    ties: number;
    otLosses: number;
    soLosses: number;
    points: number;
    pointsPercentage: number;
    regularWins: number;
    otWins: number;
    soWins: number;
    goalsFor: number;
    goalsAgainst: number;
    teamStreak: string;
    teamPast10Games: string;
    teamPims: number;
    teamKrach: number;
    teamSOS: number;
    powerPlayPercentage: number;
    penaltyKillPercentage: number;
}