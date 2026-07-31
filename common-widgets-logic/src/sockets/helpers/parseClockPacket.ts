import { ClockPacket } from "../realtime.types";

export function parseClockPacket(
    data: unknown,
): ClockPacket | null {
    try {
        const parsed =
            typeof data === "string"
                ? JSON.parse(data)
                : data;

        return {
            game_id:
                parsed?.game_id?.toString() ?? "",

            period:
                parsed?.period?.toString(),

            clock:
                parsed?.clock?.toString(),

            homescore:
                parsed?.homescore,

            awayscore:
                parsed?.awayscore,

            last_events:
                parsed?.last_events,

            last_rosters:
                parsed?.last_rosters,

            events:
                parsed?.events,

            rosters:
                parsed?.rosters,
        };
    } catch {
        return null;
    }
}