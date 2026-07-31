export interface GameCenterRaw {
    game_center: gameCenter
}

interface gameCenter {
    game_info: gameInfo,
    live: live,
    postgame: postgame,
    pregame: pregame
}

interface gameInfo {
    status?: string;
    location?: string;
    away_name: string;
    home_name: string;
    away_ab?: string;
    home_ab?: string;
    away_id: string;
    home_id: string;
    away_logo?: string;
    home_logo?: string;
    alias?: number;
    scoresheet_url?: string;
    boxscore_url?: string;
    scorekeeper?: string;
    officials?: Record<string, string>;
    formatted_date: string;
    time?: string;
    game_channel?: string;
    rink_channel?: string;
}

interface live {
    actual_start_time?: string;
    goal_summary?: goalSummary;
    shot_summary?: shotSummary;
    misc_summary?: miscSummary;
    period_list?: string[];
    periods?: period[];
    events?: Record<string, event[]>;
    away_skaters?: player[];
    away_goalies?: player[];
    away_coaches?: player[];
    home_skaters?: player[];
    home_goalies?: player[];
    home_coaches?: player[];
    home_goalie_changes?: goalieChanges[];
    away_goalie_changes?: goalieChanges[];
}

interface goalSummary {
    home_goals?: Record<string, number>;
    away_goals?: Record<string, number>;
}

interface shotSummary {
    home_shots?: Record<string, number>;
    away_shots?: Record<string, number>;
}

interface miscSummary {
    home_pim?: number;
    home_penalties?: number;
    home_pts?: number;
    away_pim?: number;
    away_penalties?: number;
    away_pts?: number;
    home_pp?: number;
    home_ppg?: number;
    away_pp?: number;
    away_ppg?: number;
}

interface period {
    id?: string;
    offset?: string;
    length?: string;
    period?: string;
    type?: string;
}

interface event {
    type: string;
    id?: string;
    event_id?: string;
    event_time: string;
    time?: string;
    time_in: string | number;
    team?: string;
    period?: string | number;
    goalie?: string;
    shooter?: string;
    shooter_team_logo?: string;
    goalie_player_image?: string;
    goalie_player_name?: string;
    goalie_player_id?: string;
    shooter_player_id?: string;
    shooter_player_image?: string;
    shooter_player_name?: string;
    team_logo?: string;
    goalie_name?: string;
    goalie_id?: string;
    start_time?: string;
    start_time_in?: string;
    end_time?: string;
    end_time_in?: string;
    onice_time?: string;
    onice_time_in?: string;
    length?: string;
    record_time?: string;
    power_play?: number;
    penalty_type_name?: string;
    penalty_player_name?: string;
    penalty_player_jersey?: string;
    penalty_player_id?: string;
    penalty_name?: string;
    goal_type?: number;
    goal_type_name?: string;
    home_goals?: string;
    away_goals?: string;
    team_id?: string;
    team_name?: string;
    team_ab?: string;
    goal_player_image?: string;
    goal_player_name?: string;
    goal_player_jersey?: string;
    goal_player_id?: string;
    goal_prior?: number;
    ass1_player_name?: string;
    ass1_player_jersey?: string;
    ass1_player_id?: string;
    ass1_prior?: number;
    ass2_player_name?: string;
    ass2_player_jersey?: string | number;
    ass2_player_id?: string | number;
    ass2_prior?: number;
    plus?: Array<string>;
    minus?: Array<string>;
    shooter_name?: string;
    shooter_jersey?: string;
    succeeded?: string;
}

interface player {
    jersey?: string;
    name?: string;
    player_id?: string;
    position?: string;
    player_image?: string;
    team_name?: string;
    goalie?: string;
    starting_player?: string;
    goals?: number;
    assists?: number;
    pims?: number;
    playing?: string;
    shots?: number;
    plusMinus?: number;
    gwg?: string;
    goals_against?: number;
    shots_against?: number;
    saves?: number;
    toi?: string;
    wlotl?: string;
}

interface goalieChanges {
    type?: string;
    event_id?: string;
    event_time?: string;
    period?: string | number;
    time?: string;
    time_in?: string;
    team_logo?: string;
    goalie_name?: string;
    goalie_id?: string;
    off_time?: string;
    shots_against?: number;
    goals_against?: number;
    on?: string;
    off?: string;
    toi?: string;
    saves?: number;
}

interface pregame {
    away_match_up?: matchUp;
    home_match_up?: matchUp;
    away_past_5?: pastGame[];
    home_past_5?: pastGame[];
    home_top_scorers?: scorer[];
    away_top_scorers?: scorer[];
    current_season_past_meetings?: pastMeeting[];
    home_current_season_record?: gamesStats;
    away_current_season_record?: gamesStats;
    home_previous_season_record?: gamesStats;
    away_previous_season_record?: gamesStats;
    home_last_5_seasons_record?: gamesStats;
    away_last_5_seasons_record?: gamesStats;
    home_all_seasons_record?: gamesStats;
    away_all_seasons_record?: gamesStats;
}

interface matchUp {
    full_season?: gamesStats;
    last_10?: gamesStats;
    home_record?: gamesStats;
    away_record?: gamesStats;
    streak?: gamesStats;
    last_game?: pastGame;
    pp_pk?: ppPkStats;
    home_pp_pk?: ppPkStats;
    away_pp_pk?: ppPkStats;
    goals_for?: number;
    goals_against?: number;
}

interface gamesStats {
    wins?: number;
    losses?: number;
    ot_losses?: number;
    so_losses?: number;
    ties?: number;
}

interface ppPkStats {
    power_play_opps?: number;
    power_play_goals?: number;
    penalty_kills?: number;
    penalty_kill_goals_against?: number;
    pp_pct?: number;
    pk_pct?: number;
}

interface pastGame {
    date?: string;
    opp_name?: string;
    opp_separator?: string;
    result?: string;
    away_goals?: string;
    home_goals?: string;
    forfeit?: string;
    power_play_opps?: string;
    penalty_kills?: string;
    power_play_goals?: string;
    penalty_kill_goals_against?: string;
}

interface pastMeeting {
    date?: string;
    game_id?: string;
    home_smlogo?: string;
    home_ab?: string;
    away_smlogo?: string;
    away_ab?: string;
    home_id?: string;
    away_id?: string;
    home_name?: string;
    away_name?: string;
    away_goals?: string;
    home_goals?: string;
    forfeit?: string;
    status?: string;
}

interface scorer {
    player_name?: string;
    jersey?: string;
    player_image?: string;
    player_id?: string;
    goals?: string;
    assists?: string;
    points?: string;
}

interface postgame {
    attendance?: string;
    actual_end_time?: string;
    actual_length?: string;
    mvps?: Array<string>;
}