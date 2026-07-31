export interface KrachOddsWidget {
    teams: krachOddsTeam[];
}

interface krachOddsTeam {
    teamId: number;
    teamName: string;
    smLogo: string;
    krach: number;
    odds: Record<number, number>;
}