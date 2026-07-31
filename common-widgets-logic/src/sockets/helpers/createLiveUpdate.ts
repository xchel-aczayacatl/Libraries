import { ClockPacket } from "../realtime.types";
import { toNumber } from "./toNumber";

export function createLiveUpdate(
  packet: ClockPacket,
) {
  return {
    gameId: packet.game_id,

    homeScore:
      toNumber(packet.homescore) ??
      undefined,

    awayScore:
      toNumber(packet.awayscore) ??
      undefined,

    period: packet.period,

    clock: packet.clock,
  };
}