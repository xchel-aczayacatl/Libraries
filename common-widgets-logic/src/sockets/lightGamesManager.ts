import { LightGameSocketClient } from "./lightGameSocketClient";
import { LiveGameUpdate } from "./realtime.types";

export interface LightGamesManagerCallbacks {
  onUpdate(update: LiveGameUpdate): void;
}

export class LightGamesManager {
  private clients = new Map<
    string,
    LightGameSocketClient
  >();

  constructor(
    private readonly callbacks:
      LightGamesManagerCallbacks,
  ) { }

  connectGame(
    gameId: string,
    channel: string,
  ) {
    if (this.clients.has(gameId))
      return;

    const client =
      new LightGameSocketClient(
        gameId,
        channel,
        {
          onUpdate: (update) => {
            this.callbacks.onUpdate(
              update,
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