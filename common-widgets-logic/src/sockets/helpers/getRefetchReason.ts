import { ClockPacket, RefetchReason } from "../realtime.types";
import { SyncState } from "./syncState";
import { toNumber } from "./toNumber";

export function getRefetchReason(
  packet: ClockPacket,
  state: SyncState,
): RefetchReason {
  const eventsTs =
    toNumber(packet.last_events);

  const rostersTs =
    toNumber(packet.last_rosters);

  if (
    eventsTs !== null ||
    rostersTs !== null
  ) {
    const changedEvents =
      eventsTs !== null &&
      eventsTs !== state.lastEventsTs;

    if (changedEvents) {
      return "events";
    }

    const changedRosters =
      rostersTs !== null &&
      rostersTs !== state.lastRostersTs;

    if (changedRosters) {
      return "rosters";
    }

    return null;
  }

  const eventsFlag =
    toNumber(packet.events) === 1;

  if (eventsFlag) {
    return "events";
  }

  const rostersFlag =
    toNumber(packet.rosters) === 1;

  if (rostersFlag) {
    return "rosters";
  }

  return null;
}