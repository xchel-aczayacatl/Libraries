import { Socket, io } from "socket.io-client";
import { createLiveUpdate } from "./helpers/createLiveUpdate";
import { getRefetchReason } from "./helpers/getRefetchReason";
import { parseClockPacket } from "./helpers/parseClockPacket";
import { rememberTimestamps } from "./helpers/rememberTimestamps";
import { SyncState } from "./helpers/syncState";
import { LiveGameUpdate, RefetchReason } from "./realtime.types";

export interface FullGameSocketCallbacks {
  onUpdate(update: LiveGameUpdate): void;

  onRefetchRequired(
    gameId: string,
    reason: RefetchReason,
  ): void | Promise<void>;
}

export class FullGameSocketClient {
  private socket: Socket | null = null;

  private state: SyncState = {
    didFirstSync: false,
    fetchInFlight: false,
    lastEventsTs: null,
    lastRostersTs: null,
  };

  constructor(
    private readonly gameId: string,
    private readonly channel: string,
    private readonly callbacks: FullGameSocketCallbacks,
  ) { }

  connect() {
    this.socket = io(
      `https://sio.timetoscore.com/${this.channel}_${this.gameId}`,
      {
        transports: ["websocket"],
        autoConnect: false,
      },
    );

    this.setupListeners();

    this.socket.connect();
  }

  disconnect() {
    this.socket?.disconnect();
    this.socket = null;
  }

  private setupListeners() {
    if (!this.socket) return;

    this.socket.on(
      "clock",
      async (data) => {
        const packet =
          parseClockPacket(data);

        if (!packet) return;

        if (
          packet.game_id !==
          this.gameId
        ) {
          return;
        }

        this.callbacks.onUpdate(
          createLiveUpdate(packet),
        );

        if (
          !this.state.didFirstSync
        ) {
          rememberTimestamps(
            packet,
            this.state,
          );

          this.state.didFirstSync =
            true;

          return;
        }

        const reason =
          getRefetchReason(
            packet,
            this.state,
          );

        if (
          reason &&
          !this.state.fetchInFlight
        ) {
          this.state.fetchInFlight =
            true;

          rememberTimestamps(
            packet,
            this.state,
          );

          try {
            await this.callbacks
              .onRefetchRequired(
                this.gameId,
                reason,
              );
          } finally {
            this.state.fetchInFlight =
              false;
          }
        }
      },
    );
  }
}