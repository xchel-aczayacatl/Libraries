export interface KrachOddsRaw {
    league_id?: number;
    level_id?: number;
    season_id?: number;
    stat_class?: number;
    teams?: krachTeam[];
    odds?: Record<number, Record<number, number>>;
}

interface krachTeam {
    team_id?: number;
    team_name?: string;
    short_name?: string;
    smlogo?: string;
    krach?: number;
    sos?: number;
}