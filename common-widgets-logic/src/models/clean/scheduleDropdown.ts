export interface ScheduleDropdown {
    seasons: season[];
    statClasses: statClass[];
    teams: team[];
}

interface season {
    seasonId: number;
    seasonName: string;
}

interface statClass {
    statClassId: number;
    statClassName: string;
}

interface team {
    teamId: number;
    teamName: string;
}