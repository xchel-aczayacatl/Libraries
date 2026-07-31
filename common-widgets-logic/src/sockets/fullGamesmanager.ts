import { FullGameSocketClient } from "./fullGameSocketClient";
import { LiveGameUpdate, RefetchReason } from "./realtime.types";

export interface FullGamesManagerCallbacks {
  onUpdate(update: LiveGameUpdate): void;
  onRefetchRequired(gameId: string, reason: RefetchReason): void | Promise<void>;
}

export class FullGamesManager {
  private clients = new Map<
    string,
    FullGameSocketClient
  >();

  constructor(
    private readonly callbacks:
      FullGamesManagerCallbacks,
  ) { }

  connectGame(
    gameId: string,
    channel: string,
  ) {
    if (this.clients.has(gameId))
      return;

    const client =
      new FullGameSocketClient(
        gameId,
        channel,
        {
          onUpdate: (update) => {
            this.callbacks.onUpdate(
              update,
            );
          },
          onRefetchRequired: (gameId, reason) => {
            return this.callbacks.onRefetchRequired(
              gameId,
              reason,
            );
          },
        },
      );

    client.connect();

    this.clients.set(
      gameId,
      client,
    );
  }

  disconnectGame(
    gameId: string,
  ) {
    const client =
      this.clients.get(gameId);

    client?.disconnect();

    this.clients.delete(
      gameId
    );
  }

  connectGames(
    games: {
      gameId: string;
      channel: string;
    }[],
  ) {
    games.forEach((game) => {
      this.connectGame(
        game.gameId,
        game.channel,
      );
    });
  }

  syncGames(
    games: {
      gameId: string;
      channel: string;
    }[],
  ) {
    const incomingIds =
      new Set(
        games.map((g) => g.gameId),
      );

    for (const currentId of this.clients.keys()) {
      if (!incomingIds.has(currentId)) {
        this.disconnectGame(
          currentId,
        );
      }
    }

    for (const game of games) {
      this.connectGame(
        game.gameId,
        game.channel,
      );
    }
  }

  disconnectAll() {
    for (const id of this.clients.keys()) {
      this.disconnectGame(id);
    }

    this.clients.clear();
  }
}