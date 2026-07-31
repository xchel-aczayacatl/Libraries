export interface GameCenterWidget {
    gameInfo: gameInfo;
    gameLive: gameLive;
}
interface gameInfo {
    status: string;
    location: string;
    awayName: string;
    homeName: string;
    awayAb: string;
    homeAb: string;
    awayId: string;
    homeId: string;
    awayLogo: string;
    homeLogo: string;
    attendance: number;
    awayCoach: string;
    homeCoach: string;
    pastMeetings: game[];
    officials: string[];
}

interface gameLive {
    homeGoalsSummary: Record<string, number>;
    awayGoalsSummary: Record<string, number>;
    homeShotsSummary: Record<string, number>;
    awayShotsSummary: Record<string, number>;
    miscSummary: miscSummary;
    gameEvents: Record<string, event[]>;
    homeGoalies: goalie[],
    awayGoalies: goalie[],
    homeSkaters: skater[],
    awaySkaters: skater[]
}

interface miscSummary {
    homePim: number;
    homePenalties: number;
    homePts: number;
    awayPim: number;
    awayPenalties: number;
    awayPts: number;
    homePp: number;
    homePpg: number;
    awayPp: number;
    awayPpg: number;
}

interface game {
    date: string;
    homeAb: string;
    homeLogo: string;
    homeGoals: number;
    awayAb: string;
    awayLogo: string;
    awayGoals: number;
}

export interface event {
    type: string;
    timeIn: string;
    team?: string;
    period: string;
    goalie?: string;
    shooter?: string;
    shooterTeamLogo?: string;
    goaliePlayerImage?: string;
    goaliePlayerName?: string;
    goaliePlayerId?: string;
    shooterPlayerId?: string;
    shooterPlayerImage?: string;
    shooterPlayerName?: string;
    teamLogo?: string;
    goalieName?: string;
    goalieId?: string;
    startTime?: string;
    startTimeIn?: string;
    endTime?: string;
    endTimeIn?: string;
    onIceTime?: string;
    onIceTimeIn?: string;
    length?: string;
    recordTime?: string;
    powerPlay?: number;
    penaltyTypeName?: string;
    penaltyPlayerName?: string;
    penaltyPlayerId?: string;
    penaltyName?: string;
    goalType?: number;
    goalTypeName?: string;
    homeGoals?: string;
    awayGoals?: string;
    teamId?: string;
    teamName?: string;
    teamAb?: string;
    goalPlayerImage?: string;
    goalPlayerName?: string;
    goalPlayerId?: string;
    goalPrior?: number;
    ass1PlayerName?: string;
    ass1PlayerId?: number;
    ass1Prior?: number;
    ass2PlayerName?: string;
    ass2PlayerId?: number;
    ass2Prior?: number;
    shooterName?: string;
    succeeded?: string;
}

export interface skater {
    playerJersey: string;
    playerName: string;
    playerImage: string;
    playerId: string;
    position: string;
    goals: number;
    assists: number;
    points: number;
    shots: number;
    gwGoals: number;
}

export interface goalie {
    playerJersey: string;
    playerName: string;
    playerImage: string;
    playerId: string;
    saves: number;
    shotsAgainst: number;
    goalsAgainst: number,
    savePercentage: number;
    toi: string
}