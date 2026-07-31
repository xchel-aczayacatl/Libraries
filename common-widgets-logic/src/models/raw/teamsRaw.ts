export interface TeamsRaw {
    teams: team[];
}

interface team {
    team_name?: string;
    short_name?: string;
    mascot_name?: string;
    team_id?: string;
    smlogo?: string;
    team_ab?: string;
    program_id?: string;
    program_name?: string;
    program_ab?: string;
    url?: string;
    team_banner?: string;
    level_id?: string;
}