export interface SyncState {
  didFirstSync: boolean;

  fetchInFlight: boolean;

  lastEventsTs: number | null;

  lastRostersTs: number | null;
}