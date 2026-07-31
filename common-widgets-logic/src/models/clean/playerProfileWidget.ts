export interface PlayerProfileWidget {
  playerInfo: playerInfo,
  lifetimeStats: playerStats,
  seasonStats: playerStats,
  statsbyTeam: playerStatsbyTeam[],
  statsbyGame: playerStatsbyGame[] 
}

interface playerInfo {
  playerName: string,
  playerImage: string,
  playerPosition: string,
  playerShoots: string,
  playerHeight: string,
  playerWeight: number,
  placeOfBirth: string,
  dateofBirth: string
}

interface playerStats {
  gamesPlayed: number;
  wins?: number;
  goalsAgainstAve?: number;
  savePct?: number;
  shutouts?: number;
  goals?: number;
  assists?: number;
  points?: number;
  gwGoals?: number;
}

interface playerStatsbyTeam {
  teamName: string;
  teamId: number;
  seasonName: string;
  startDate: string;
  gamesPlayed: number;
  goals?: number;
  assists?: number;
  points?: number;
  pims?: number;
  ppg?: number;
  shg?: number;
  sog?: number;
  gwg?: number;
  gaa?: number;
  savePct?: number;
  wins?: number;
  losses?: number;
  otLosses?: number;
  soLosses?: number;
  toi?: string;
  shotsAgainst?: number;
  saves?: number;
  goalsAgainst?: string;
}

interface playerStatsbyGame {
  seasonName: string;
  gameId: number;
  oppName: string;
  matchupSymbol: string;
  date: string;
  wlotl?: number;
  shots?: number;
  goalsAgainst?: number;
  savePct?: number;
  pims: number;
  goals?: number;
  assists?: number;
  points?: number;
  ppg?: number;
  shg?: number;
  sog?: number;
  gwg?: number;
}