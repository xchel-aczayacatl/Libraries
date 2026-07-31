export interface LeaguesRaw {
    leagues: league[];
}

interface league {
    league_name?: string;
    league_id?: number;
    current_season?: number;
    next_season?: number;
    league_ab?: string;
    default_stat_class_tag?: number;
    league_logo?: string;
    stat_classes: statClass[];
    seasons: season[];
}

interface statClass {
    stat_class_name?: string;
    stat_class_id?: string;
}

interface season {
    season_name?: string;
    season_id?: string;
    start_date?: string;
    default_stat_class_tag?: string;
}