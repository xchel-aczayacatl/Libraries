import { ScheduleWidget } from "./scheduleWidget";
import { SkatersGoaliesWidget } from "./skatersGoaliesWidget";
import { SpecialTeamsWidget } from "./specialTeamsWidget";

export interface TeamWidget {
    teamId: number;
    teamName: string;
    teamLogo: string;
    teamSkaterLeaders: statLeader[];
    teamGoalieLeaders: statLeader[];
    schedule: ScheduleWidget;
    skaters: skater[];
    goalies: goalie[];
    skatersGoaliesStats: SkatersGoaliesWidget;
    specialTeamsStats: specialStats;
    staff: staff[];
}

interface statLeader {
    stat: string;
    statLabel: string;
    playerName: string;
    playerPhoto: string;
    playerId: number;
    value: number;
}

interface skater {
    playerId: number;
    playerJersey: number;
    playerName: string;
    playerPhoto: string;
    position: string;
    shootingHand: string;
    playerHeight: string;
    playerWeight: number;
    dateOfBirth: string;
    birthPlace: string;
}

interface goalie {
    playerId: number;
    playerJersey: number;
    playerName: string;
    playerPhoto: string;
    position: string;
    catchingHand: string;
    playerHeight: string;
    playerWeight: number;
    dateOfBirth: string;
    birthPlace: string;
}

interface staff {
    staffName: string;
    staffPhoto: string;
    position: string;
}

interface specialStats {
    ppPct: number;
    ppPctPlace: number;
    pkPct: number;
    pkPctPlace: number;
    ppGoals: number;
    ppGoalsPlace: number;
    shGoals: number;
    shGoalsPlace: number;
}