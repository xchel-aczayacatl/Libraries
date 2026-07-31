import { io, Socket } from "socket.io-client";
import { createLiveUpdate } from "./helpers/createLiveUpdate";
import { parseClockPacket } from "./helpers/parseClockPacket";
import { LiveGameUpdate } from "./realtime.types";

export interface LightGameSocketCallbacks {
  onUpdate(update: LiveGameUpdate): void;
}

export class LightGameSocketClient {
  private socket: Socket | null = null;

  constructor(
    private readonly gameId: string,
    private readonly channel: string,
    private readonly callbacks: LightGameSocketCallbacks,
  ) { }

  connect() {
    this.socket = io(
      `https://sio.timetoscore.com/${this.channel}_${this.gameId}`,
      {
        transports: ["websocket"],
        autoConnect: false,
      },
    );

    this.socket.on("clock", (data) => {
      const packet = parseClockPacket(data);

      if (!packet) return;
      if (packet.game_id !== this.gameId) return;

      this.callbacks.onUpdate(
        createLiveUpdate(packet),
      );
    });

    this.socket.connect();
  }

  disconnect() {
    this.socket?.disconnect();
    this.socket = null;
  }
}