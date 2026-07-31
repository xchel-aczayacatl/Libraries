export interface StandingsRaw {
    standings: standings;
}

interface standings {
    leagues: league[];
}

interface league {
    id?: number;
    season?: number;
    league_name?: string;
    stat_class_tag?: number;
    stats_mask?: string;
    stats2_mask?: string;
    levels: level[];
}

interface level {
    id?: number;
    name?: string;
    level_name?: string;
    conferences: conference[];
}

interface conference {
    id?: number;
    name?: string;
    conf_name?: string;
    conf_short_name?: string;
    teams: team[];
}

interface team {
    id?: number;
    team_name?: string;
    name?: string;
    city?: string;
    club?: string;
    short_name?: string;
    logo?: string;
    smlogo?: string;
    url?: string;
    games_played?: number;
    place?: number;
    wins?: number;
    total_wins?: string;
    losses?: number;
    ties?: number;
    pims?: number;
    otlosses?: number;
    otwins?: number;
    so_wins?: number;
    so_losses?: number;
    home_so_wins?: string;
    home_so_losses?: string;
    away_so_wins?: string;
    away_so_losses?: string;
    pts?: number;
    goals_for?: number;
    goals_against?: number;
    plusminus?: number;
    tiebreaker?: string;
    game_misconducts?: number;
    home_wins?: number;
    home_total_wins?: string;
    home_losses?: number;
    home_ties?: number;
    home_otlosses?: number;
    home_otwins?: number;
    away_wins?: number;
    away_total_wins?: string;
    away_losses?: number;
    away_ties?: number;
    away_otlosses?: number;
    away_otwins?: number;
    periods_won?: string;
    periods_lost?: string;
    periods_tied?: string;
    streak?: string;
    pts_per_game?: string;
    win_pct?: string;
    pts_pct?: string;
    games_remaining?: number;
    playoff_flag?: string;
    krach?: number;
    strength_of_schedule?: string;
    past_10?: string;
}