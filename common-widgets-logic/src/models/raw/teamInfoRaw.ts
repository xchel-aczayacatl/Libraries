export interface TeamInfoRaw {
    team_id?: number;
    team_name?: string;
    team_ab?: string;
    team_logo?: string;
    website?: string;
    team_banner?: string;
    leagues?: league[];
    levels?: level[];
}

interface league {
    league_id?: string;
    league_name?: string;
    current_season?: string;
    next_season?: string;
}

interface level {
    level_id?: string;
    level_name?: string;
    conf_id?: string;
    conf_name?: string;
    season_id?: string;
    season_name?: string;
    season_start_date?: string;
}