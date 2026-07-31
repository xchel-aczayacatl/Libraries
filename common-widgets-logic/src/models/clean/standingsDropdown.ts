export interface StandingsDropdown {
    seasons: season[];
    statClasses: statClass[];
}

interface season {
    seasonId: number;
    seasonName: string;
}

interface statClass {
    statClassId: number;
    statClassName: string;
}