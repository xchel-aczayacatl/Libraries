import { playoffsRaw } from "../models/raw/playoffsRaw";
import { PlayoffsWidget, PlayoffRound, PlayoffMatchup, PlayoffTeam, PlayoffResult } from "../models/clean/playoffsWidget";
import { PlayoffsLevelDropdown } from "../models/clean/playoffsLevelDropdown";

export const mapPlayoffs = (raw: playoffsRaw): PlayoffsWidget => {
  const playoff = raw.playoff || {};
  const spec = playoff.spec || {};
  const rawRounds = spec.rounds || [];
  const rawMatches = spec.matches || [];
  const rawSlots = spec.slots || [];
  const rawResults = playoff.results || [];

  const levelName = playoff.level_name || "Division 1";

  // Create lookups
  const slotsMap = new Map(rawSlots.map(s => [s.id, s]));
  const matchesMap = new Map(rawMatches.map(m => [m.id, m]));

  const getMatchLabel = (matchId: string): string => {
    const match = matchesMap.get(matchId);
    return match?.label || matchId;
  };

  const resolveTeamFromSlot = (slotId?: string): PlayoffTeam => {
    if (!slotId) {
      return { name: "TBD" };
    }

    const slot = slotsMap.get(slotId);
    if (!slot || !slot.source) {
      return { name: slotId };
    }

    const { kind, rank, match: sourceMatchId } = slot.source;

    if (kind === "seed") {
      return {
        name: `${levelName} ${rank || ""}`.trim(),
        id: slotId
      };
    }

    if (kind === "winnerOf" && sourceMatchId) {
      const parentLabel = getMatchLabel(sourceMatchId);
      return {
        name: `Winner of ${parentLabel}`,
        id: slotId
      };
    }

    return { name: slotId };
  };

  const rounds: PlayoffRound[] = rawRounds.map(r => {
    const roundMatches = rawMatches.filter(m => m.round === r.id);

    const matchups: PlayoffMatchup[] = roundMatches.map(m => {
      // Find results matching this match's sequence or id
      const matchResults = Object.values(rawResults).filter(
        res => res.sequence === m.sequence?.toString() || res.sequence === m.id
      );

      // Resolve home and away teams
      let homeTeam: PlayoffTeam = resolveTeamFromSlot(m.home);
      let awayTeam: PlayoffTeam = resolveTeamFromSlot(m.away);

      let dateInfo = "";

      // If we have results, we can enrich the team details
      if (matchResults.length > 0) {
        const latestResult = matchResults[matchResults.length - 1];

        if (latestResult.home_team) {
          homeTeam.name = latestResult.home_team;
          homeTeam.logo = latestResult.home_smlogo || "";
          homeTeam.id = latestResult.home_id;
        }
        if (latestResult.away_team) {
          awayTeam.name = latestResult.away_team;
          awayTeam.logo = latestResult.away_smlogo || "";
          awayTeam.id = latestResult.away_id;
        }

        // Determine scores/winners if the game is finished
        if (latestResult.game_status?.toLowerCase() === "final" || latestResult.result_string) {
          const homeGoals = latestResult.home_goals ?? 0;
          const awayGoals = latestResult.away_goals ?? 0;
          homeTeam.score = homeGoals;
          awayTeam.score = awayGoals;

          if (homeGoals > awayGoals) {
            homeTeam.isWinner = true;
          } else if (awayGoals > homeGoals) {
            awayTeam.isWinner = true;
          }
        }

        if (latestResult.formatted_time) {
          dateInfo = latestResult.formatted_time;
        } else if (latestResult.date) {
          dateInfo = latestResult.date;
        }
      }

      const results: PlayoffResult[] = matchResults.map(res => ({
        gameId: res.game_id,
        formattedTime: res.formatted_time,
        date: res.date,
        location: res.location,
        homeGoals: res.home_goals,
        awayGoals: res.away_goals,
        gameStatus: res.game_status,
        scoresheetLink: res.scoresheet_link,
        resultString: res.result_string
      }));

      return {
        id: m.id || "",
        sequence: m.sequence,
        label: m.label,
        home: homeTeam,
        away: awayTeam,
        dateInfo,
        results
      };
    });

    return {
      id: r.id || "",
      label: r.label || "",
      matchups
    };
  });

  return {
    type: playoff.type || 0,
    leagueId: playoff.league_id || 0,
    levelId: playoff.level_id || 0,
    seasonId: playoff.season_id || 0,
    leagueName: playoff.league_name || "",
    levelName: playoff.level_name || "",
    levelLabel: playoff.level_label || "",
    rounds
  };
};

export const mapPlayoffsLevels = (raw: playoffsRaw): PlayoffsLevelDropdown => {
  const levels = (raw.available_levels ?? []).map(l => ({
    levelId: l.level_id ?? 0,
    levelName: l.level_name ?? "",
    levelLabel: l.level_label ?? ""
  }));

  return { levels };
};
