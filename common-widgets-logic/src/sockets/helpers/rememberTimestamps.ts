import { ClockPacket } from "../realtime.types";
import { toNumber } from "./toNumber";
import { SyncState } from "./syncState";

export function rememberTimestamps(
  packet: ClockPacket,
  state: SyncState,
): void {
  const eventsTs =
    toNumber(packet.last_events);

  const rostersTs =
    toNumber(packet.last_rosters);

  if (eventsTs !== null) {
    state.lastEventsTs = eventsTs;
  }

  if (rostersTs !== null) {
    state.lastRostersTs = rostersTs;
  }
}