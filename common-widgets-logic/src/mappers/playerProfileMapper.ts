import { PlayerInfoRaw, PlayerProfileWidget, PlayerStatsRaw } from "../models";

export const mapPlayerProfile = (
  playerInfo: PlayerInfoRaw, playerStats: PlayerStatsRaw
): PlayerProfileWidget => {

  const plays = playerInfo.player_info.plays;
  const teamsStats = new Map();
  const gamesStats = new Map();
  let lifetime: PlayerProfileWidget["lifetimeStats"];
  let currentSeason: PlayerProfileWidget["seasonStats"];

  const info = {
    playerName: playerInfo.player_info.player_name ?? "",
    playerImage: playerInfo.player_info.player_image ?? "",
    playerPosition: (playerInfo.player_info.jersey ? "#" + playerInfo.player_info.jersey : "") + (playerInfo.player_info.plays ? " - " + playerInfo.player_info.plays : ""),
    playerShoots: playerInfo.player_info.shoots ?? "",
    playerHeight: (playerInfo.player_info.heightft && playerInfo.player_info.heightin) ? playerInfo.player_info.heightft + "'" + playerInfo.player_info.heightin + "''" : "--",
    playerWeight: parseInt(playerInfo.player_info.weight ?? "0"),
    placeOfBirth: (playerInfo.player_info.town ?? "") + (playerInfo.player_info.country_name ? ", " + playerInfo.player_info.country_name : ""),
    dateofBirth: (playerInfo.player_info.birthdate ?? "")
  }

  if (plays === "G") {
    lifetime = {
      gamesPlayed: parseInt(playerStats.lifetime_player_stats.games_played ?? "0"),
      wins: parseInt(playerStats.lifetime_player_stats.wins ?? "0"),
      goalsAgainstAve: parseFloat(playerStats.lifetime_player_stats.goals_against_ave ?? "0"),
      shutouts: parseInt(playerStats.lifetime_player_stats.shutouts ?? "0"),
      savePct: parseFloat(playerStats.lifetime_player_stats.save_pct ?? "0")
    }

    currentSeason = {
      gamesPlayed: parseInt(playerStats.current_season_stats.games_played ?? "0"),
      wins: parseInt(playerStats.current_season_stats.wins ?? "0"),
      goalsAgainstAve: parseFloat(playerStats.current_season_stats.goals_against_ave ?? "0"),
      shutouts: parseInt(playerStats.current_season_stats.shutouts ?? "0"),
      savePct: parseFloat(playerStats.current_season_stats.save_pct ?? "0")
    }

    playerStats.team_player_stats.reverse().forEach(team => {
      if (!team.team_id || !team.season_id) return;
      const teamsKey = `${team.season_id}-${team.team_id}`;
      if (!teamsStats.has(teamsKey)) {
        teamsStats.set(teamsKey, {
          teamName: team.team_name ?? "",
          teamId: parseInt(team.team_id ?? "-1"),
          seasonName: team.season_name ?? "",
          startDate: team.start_date ?? "--/--/--",
          gamesPlayed: parseInt(team.goalie_games_played ?? "0"),
          gaa: parseInt(team.goals_against_ave ?? "0"),
          savePct: parseFloat(team.save_pct ?? "0"),
          wins: parseInt(team.wins ?? "0"),
          losses: parseInt(team.losses ?? "0"),
          otLosses: parseInt(team.ot_losses ?? "0"),
          soLosses: parseInt(team.so_losses ?? "0"),
          toi: team.toi ?? "00:00",
          shotsAgainst: parseInt(team.shots_against ?? "0"),
          saves: parseInt(team.saves ?? "0"),
          goalsAgainst: parseInt(team.goals_against ?? "0")
        })
      }
    })

    teamsStats.set("total", {
      teamName: "Total",
      teamId: 0,
      seasonName: "All Seasons",
      startDate: "--/--/--",
      gamesPlayed: parseInt(playerStats.lifetime_player_stats.games_played ?? "0"),
      gaa: parseInt(playerStats.lifetime_player_stats.goals_against_ave ?? "0"),
      savePct: parseFloat(playerStats.lifetime_player_stats.save_pct ?? "0"),
      wins: parseInt(playerStats.lifetime_player_stats.wins ?? "0"),
      losses: parseInt(playerStats.lifetime_player_stats.losses ?? "0"),
      otLosses: parseInt(playerStats.lifetime_player_stats.ot_losses ?? "0"),
      soLosses: parseInt(playerStats.lifetime_player_stats.so_losses ?? "0"),
      toi: playerStats.lifetime_player_stats.toi ?? "00:00",
      shotsAgainst: parseInt(playerStats.lifetime_player_stats.shots_against ?? "0"),
      saves: parseInt(playerStats.lifetime_player_stats.saves ?? "0"),
      goalsAgainst: parseInt(playerStats.lifetime_player_stats.goals_against ?? "0")
    })

    playerStats.detailed_player_stats.forEach(game => {
      if (!gamesStats.has(game.game_id)) {
        gamesStats.set(game.game_id, {
          seasonName: game.season_name ?? "",
          gameId: parseInt(game.game_id ?? "0"),
          oppName: game.opp_name,
          matchupSymbol: game.matchup_name?.includes("@") ? "@" : "vs",
          date: game.date ?? "--/--/--",
          wlotl: parseInt(game.wlotl ?? "0"),
          shots: parseInt(game.shots ?? "0"),
          goalsAgainst: parseInt(game.goals_against ?? "0"),
          savePct: parseFloat(game.save_pct ?? "0"),
          pims: parseInt(game.pims ?? "0")
        })
      }
    })
  } else {
    lifetime = {
      gamesPlayed: parseInt(playerStats.lifetime_player_stats.games_played ?? "0"),
      goals: parseInt(playerStats.lifetime_player_stats.goals ?? "0"),
      assists: parseInt(playerStats.lifetime_player_stats.assists ?? "0"),
      points: parseInt(playerStats.lifetime_player_stats.points ?? "0"),
      gwGoals: parseInt(playerStats.lifetime_player_stats.game_winning_goals ?? "0")
    }

    currentSeason = {
      gamesPlayed: parseInt(playerStats.current_season_stats.games_played ?? "0"),
      goals: parseInt(playerStats.current_season_stats.goals ?? "0"),
      assists: parseInt(playerStats.current_season_stats.assists ?? "0"),
      points: parseInt(playerStats.current_season_stats.points ?? "0"),
      gwGoals: parseInt(playerStats.current_season_stats.game_winning_goals ?? "0")
    }

    playerStats.team_player_stats.forEach(team => {
      if (!team.team_id || !team.season_id) return;
      const teamsKey = `${team.season_id}-${team.team_id}`;
      if (!teamsStats.has(teamsKey)) {
        teamsStats.set(teamsKey, {
          teamName: team.team_name ?? "",
          teamId: team.team_id ?? "",
          seasonName: team.season_name ?? "",
          startDate: team.start_date ?? "--/--/--",
          gamesPlayed: parseInt(team.games_played ?? "0"),
          goals: parseInt(team.goals ?? "0"),
          assists: parseInt(team.assists ?? "0"),
          points: parseInt(team.points ?? "0"),
          pims: parseInt(team.pims ?? "0"),
          ppg: parseInt(team.ppg ?? "0"),
          shg: parseInt(team.shg ?? "0"),
          sog: parseInt(team.sog ?? "0"),
          gwg: parseInt(team.gwg ?? "0")
        })
      }
      console.log({ teamsKey })
    })

    const totalPims = teamsStats.size > 0 ? Array.from(teamsStats.values()).reduce((acc, team) => acc + (team.pims ?? 0), 0) : 0;
    const totalSog = teamsStats.size > 0 ? Array.from(teamsStats.values()).reduce((acc, team) => acc + (team.sog ?? 0), 0) : 0;

    teamsStats.set("total", {
      teamName: "Total",
      teamId: 0,
      seasonName: "All Seasons",
      startDate: "--/--/--",
      gamesPlayed: parseInt(playerStats.lifetime_player_stats.games_played ?? "0"),
      goals: parseInt(playerStats.lifetime_player_stats.goals ?? "0"),
      assists: parseInt(playerStats.lifetime_player_stats.assists ?? "0"),
      points: parseInt(playerStats.lifetime_player_stats.points ?? "0"),
      pims: totalPims,
      ppg: parseInt(playerStats.lifetime_player_stats.power_play_goals ?? "0"),
      shg: parseInt(playerStats.lifetime_player_stats.short_handed_goals ?? "0"),
      sog: totalSog,
      gwg: parseInt(playerStats.lifetime_player_stats.game_winning_goals ?? "0")
    })

    playerStats.detailed_player_stats.forEach(game => {
      if (!gamesStats.has(game.game_id)) {
        gamesStats.set(game.game_id, {
          seasonName: game.season_name ?? "",
          gameId: parseInt(game.game_id ?? "0"),
          oppName: game.opp_name,
          matchupSymbol: game.matchup_name?.includes("@") ? "@" : "vs",
          date: game.date ?? "--/--/--",
          goals: parseInt(game.goals ?? "0"),
          assists: parseInt(game.assists ?? "0"),
          points: parseInt(game.points ?? "0"),
          pims: parseInt(game.pims ?? "0"),
          ppg: parseInt(game.ppg ?? "0"),
          shg: parseInt(game.shg ?? "0"),
          sog: parseInt(game.sog ?? "0"),
          gwg: parseInt(game.gwg ?? "0")
        })
      }
    })
  }

  return {
    playerInfo: info,
    lifetimeStats: lifetime,
    seasonStats: currentSeason,
    statsbyTeam: Array.from(teamsStats.values()),
    statsbyGame: Array.from(gamesStats.values())
  }
}