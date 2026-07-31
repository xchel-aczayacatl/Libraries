import { GameCenterRaw, GameCenterWidget } from "../models"
import { doubleFormattingN } from "../utils";

export const mapGameCenter = (gameCenterRaw: GameCenterRaw): GameCenterWidget => {
    const gameInfo = {
        status: gameCenterRaw.game_center.game_info?.status || "Unknown Status",
        location: gameCenterRaw.game_center.game_info?.location || "Unknown Location",
        awayName: gameCenterRaw.game_center.game_info?.away_name || "Unknown Away Team",
        homeName: gameCenterRaw.game_center.game_info?.home_name || "Unknown Home Team",
        awayAb: gameCenterRaw.game_center.game_info?.away_ab || "Unknown Away Abbreviation",
        homeAb: gameCenterRaw.game_center.game_info?.home_ab || "Unknown Home Abbreviation",
        awayId: gameCenterRaw.game_center.game_info?.away_id || "Unknown Away ID",
        homeId: gameCenterRaw.game_center.game_info?.home_id || "Unknown Home ID",
        awayLogo: gameCenterRaw.game_center.game_info?.away_logo || "Unknown Away Logo",
        homeLogo: gameCenterRaw.game_center.game_info?.home_logo || "Unknown Home Logo",
        attendance: parseInt(gameCenterRaw.game_center.postgame?.attendance ?? "0"),
        awayCoach: gameCenterRaw.game_center.live?.away_coaches?.find(coach => coach.position?.toString() === "X")?.name || "",
        homeCoach: gameCenterRaw.game_center.live?.home_coaches?.find(coach => coach.position?.toString() === "X")?.name || "",
        pastMeetings: gameCenterRaw.game_center.pregame?.current_season_past_meetings?.map(meeting => ({
            date: meeting.date || "Unknown Date",
            awayAb: meeting.away_ab || "Unknown Away Abbreviation",
            awayLogo: meeting.away_smlogo || "Unknown Away Logo",
            awayGoals: parseInt(meeting.away_goals ?? "0"),
            homeAb: meeting.home_ab || "Unknown Home Abbreviation",
            homeLogo: meeting.home_smlogo || "Unknown Home Logo",
            homeGoals: parseInt(meeting.home_goals ?? "0")
        })) || [],
        officials: Object.values(gameCenterRaw.game_center.game_info?.officials ?? [])
    };

    const gameLive = {
        homeGoalsSummary: gameCenterRaw.game_center.live?.goal_summary?.home_goals || {},
        awayGoalsSummary: gameCenterRaw.game_center.live?.goal_summary?.away_goals || {},
        homeShotsSummary: gameCenterRaw.game_center.live?.shot_summary?.home_shots || {},
        awayShotsSummary: gameCenterRaw.game_center.live?.shot_summary?.away_shots || {},
        miscSummary: {
            homePim: gameCenterRaw.game_center.live?.misc_summary?.home_pim ?? 0,
            homePenalties: gameCenterRaw.game_center.live?.misc_summary?.home_penalties ?? 0,
            homePts: gameCenterRaw.game_center.live?.misc_summary?.home_pts ?? 0,
            awayPim: gameCenterRaw.game_center.live?.misc_summary?.away_pim ?? 0,
            awayPenalties: gameCenterRaw.game_center.live?.misc_summary?.away_penalties ?? 0,
            awayPts: gameCenterRaw.game_center.live?.misc_summary?.away_pts ?? 0,
            homePp: gameCenterRaw.game_center.live?.misc_summary?.home_pp ?? 0,
            homePpg: gameCenterRaw.game_center.live?.misc_summary?.home_ppg ?? 0,
            awayPp: gameCenterRaw.game_center.live?.misc_summary?.away_pp ?? 0,
            awayPpg: gameCenterRaw.game_center.live?.misc_summary?.away_ppg ?? 0
        },
        gameEvents: Object.fromEntries(
            Object.entries(gameCenterRaw.game_center?.live?.events ?? {}).map(([period, events]) => [
                period,
                events.map(event => ({
                    type: event.type || "",
                    timeIn: String(event.time_in ?? ""),
                    period: String(event.period ?? ""),
                    team: event.team,
                    goalie: event.goalie,
                    shooter: event.shooter,
                    shooterTeamLogo: event.shooter_team_logo,
                    goaliePlayerImage: event.goalie_player_image,
                    goaliePlayerName: event.goalie_player_name,
                    goaliePlayerId: event.goalie_player_id,
                    shooterPlayerId: event.shooter_player_id,
                    shooterPlayerName: event.shooter_player_name,
                    shooterPlayerImage: event.shooter_player_image,
                    teamLogo: event.team_logo,
                    goalieName: event.goalie_name,
                    goalieId: event.goalie_id,
                    startTime: event.start_time,
                    startTimeIn: event.start_time_in,
                    endTime: event.end_time,
                    endTimeIn: event.end_time_in,
                    onIceTime: event.onice_time,
                    onIceTimeIn: event.onice_time_in,
                    length: event.length,
                    recordTime: event.record_time,
                    powerPlay: event.power_play,
                    penaltyTypeName: event.penalty_type_name,
                    penaltyPlayerName: event.penalty_player_name,
                    penaltyPlayerId: event.penalty_player_id,
                    penaltyName: event.penalty_name,
                    goalType: event.goal_type,
                    goalTypeName: event.goal_type_name,
                    homeGoals: event.home_goals,
                    awayGoals: event.away_goals,
                    teamId: event.team_id,
                    teamName: event.team_name,
                    teamAb: event.team_ab,
                    goalPlayerImage: event.goal_player_image,
                    goalPlayerName: event.goal_player_name,
                    goalPlayerId: event.goal_player_id,
                    goalPrior: event.goal_prior,
                    ass1PlayerName: event.ass1_player_name,
                    ass1PlayerId: Number(event.ass1_player_id),
                    ass1Prior: event.ass1_prior,
                    ass2PlayerName: event.ass2_player_name,
                    ass2PlayerId: Number(event.ass2_player_id),
                    ass2Prior: event.ass2_prior,
                    shooterName: event.shooter_name,
                    succeeded: event.succeeded
                }))
            ])
        ),
        homeGoalies: gameCenterRaw.game_center.live?.home_goalies?.map(goalie => ({
            playerJersey: goalie.jersey || "",
            playerName: goalie.name || "",
            playerImage: goalie.player_image || "",
            playerId: goalie.player_id || "",
            saves: goalie.saves || 0,
            shotsAgainst: goalie.shots_against || 0,
            goalsAgainst: goalie.goals_against || 0,
            savePercentage: doubleFormattingN(goalie.shots_against && goalie.saves ? (goalie.saves / goalie.shots_against) * 100 : 0.0, 1),
            toi: goalie.toi || ""
        })) || [],
        awayGoalies: gameCenterRaw.game_center.live?.away_goalies?.map(goalie => ({
            playerJersey: goalie.jersey || "",
            playerName: goalie.name || "",
            playerImage: goalie.player_image || "",
            playerId: goalie.player_id || "",
            saves: goalie.saves || 0,
            shotsAgainst: goalie.shots_against || 0,
            goalsAgainst: goalie.goals_against || 0,
            savePercentage: doubleFormattingN(goalie.shots_against && goalie.saves ? (goalie.saves / goalie.shots_against) * 100 : 0.0, 1),
            toi: goalie.toi || ""
        })) || [],
        homeSkaters: gameCenterRaw.game_center.live?.home_skaters?.map(skater => ({
            playerJersey: skater.jersey || "",
            playerName: skater.name || "",
            playerImage: skater.player_image || "",
            playerId: skater.player_id || "",
            position: skater.playing || "",
            goals: skater.goals || 0,
            assists: skater.assists || 0,
            points: 0,
            shots: skater.shots || 0,
            gwGoals: parseInt(skater.gwg ?? "0")
        })) || [],
        awaySkaters: gameCenterRaw.game_center.live?.away_skaters?.map(skater => ({
            playerJersey: skater.jersey || "",
            playerName: skater.name || "",
            playerImage: skater.player_image || "",
            playerId: skater.player_id || "",
            position: skater.playing || "",
            goals: skater.goals || 0,
            assists: skater.assists || 0,
            points: 0,
            shots: skater.shots || 0,
            gwGoals: parseInt(skater.gwg ?? "0")
        })) || []
    };

    return {
        gameInfo,
        gameLive
    };

}