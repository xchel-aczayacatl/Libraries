export interface PlayerInfoRaw {
    player_info: playerInfo;
}

interface playerInfo {
    player_name?: string;
    heightft?: string;
    heightin?: string;
    weight?: string;
    town?: string;
    height?: string;
    state?: string;
    display_hometown?: string;
    birthdate?: string;
    birth_year?: string;
    plays?: string;
    country_name?: string;
    country_flag?: string;
    shoots?: string;
    player_image?: string;
    last_game_played?: string;
    team_name?: string;
    team_smlogo?: string;
    jersey?: string;
    query?: string;
    games_played?: string;
    wins?: string;
    ties?: string;
    losses?: string;
    ot_losses?: string;
    so_losses?: string;
    so_wins?: string;
    ot_wins?: string;
    goals_against_ave?: string;
    old_goals_against_ave?: string;
    save_pct?: string;
    toi?: string;
    saves?: string;
    goals_against?: string;
    shots_against?: string;
    shutouts?: string;
    goalie_games_played?: string;
    goals?: string;
    assists?: string;
    points?: string;
    points_per_game?: string;
    header: playerTotals
    player_media?: playerMedia[];
    teams: team[];
    leagues: league[];
}

interface playerTotals {
    season_restrict?: string;
    title?: string;
    gamesPlayed?: string;
    wins?: string;
    ties?: string;
    losses?: string;
    ot_losses?: string;
    so_losses?: string;
    so_wins?: string;
    ot_wins?: string;
    goals_against_ave?: string;
    old_goals_against_ave?: string;
    save_pct?: string;
    toi?: string;
    saves?: string;
    goals_against?: string;
    shots_against?: string;
    shutouts?: string;
    goalie_games_played?: string;
    goals?: string;
    assists?: string;
    points?: string;
    points_per_game?: string;
}

interface playerMedia {
    player?: string;
    player_media_type?: string;
    player_media_title?: string;
    player_media_original_name?: string;
    player_media_fileName?: string;
    height?: string;
    width?: string;
    player_media_url?: string;
}

interface team {
    team_name?: string;
    season_name?: string;
    start_date?: string;
    games_played?: string;
    goals?: string;
    ppg?: string;
    shg?: string;
    assists?: string;
    ppa?: string;
    sha?: string;
    points?: string;
    ppp?: string;
    shp?: string;
    saves?: string;
    goals_against?: string;
    shots_against?: string;
    shutouts?: string;
    pims?: string;
    toi?: string;
    goalie_games_played?: string;
    wins?: string;
    reg_wins?: string;
    tie?: string;
    losses?: string;
    ot_losses?: string;
    so_losses?: string;
    ot_wins?: string;
    so_wins?: string;
    old_goals_against_ave?: string;
    goals_against_ave?: string;
    save_pct?: string;
    plusminus?: string;
    gwg?: string;
    sog?: string;
    shog?: string;
    team_id?: string;
    season_id?: string;
    league_id?: string;
    league_name?: string;
    roll_season?: string;
    roll_team?: string;
}

interface league {
    league?: number;
    league_name?: string;
    stat_classes: statClass[];
}

interface statClass {
    stat_class_name?: string;
    stat_class_tag?: number;
}