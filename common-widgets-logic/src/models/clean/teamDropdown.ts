export interface TeamDropdown {
    seasons: season[];
    teams: team[];
}

interface season {
    seasonId: number;
    seasonName: string;
}

interface team {
    teamId: number;
    teamName: string;
}