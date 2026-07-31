export interface ClockPacket {
  game_id: string;
  period?: string;
  clock?: string;
  homescore?: number;
  awayscore?: number;

  last_events?: number;
  last_rosters?: number;

  events?: number;
  rosters?: number;
}

export interface LiveGameUpdate {
  gameId: string;

  homeScore?: number;
  awayScore?: number;

  period?: string;
  clock?: string;
}

export type RefetchReason =
  | "events"
  | "rosters"
  | "initial"
  | null;