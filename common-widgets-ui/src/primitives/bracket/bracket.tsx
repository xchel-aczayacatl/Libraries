import React, { useLayoutEffect, useRef, useState } from "react";
import { Box } from "../box";

export interface BracketTeam {
  name: string;
  isWinner?: boolean;
  score?: number | string;
}

export interface BracketMatchup {
  id: string | number;
  title: string;
  teams: BracketTeam[];
  dateInfo?: string;
}

export interface BracketRound {
  title: string;
  matchups: BracketMatchup[];
}

export interface BracketProps {
  rounds?: BracketRound[];
}

interface ConnectorPath {
  key: string;
  d: string;
}

// Each matchup in a round feeds into the next round's matchup at the
// proportionally-corresponding index. This covers both a straight halving
// (e.g. 4 quarterfinals -> 2 semifinals) and a same-count round (e.g. a
// play-in round whose winners drop into paired-up semifinal slots).
function getTargetIndex(sourceIndex: number, currentCount: number, nextCount: number): number {
  return Math.floor((sourceIndex * nextCount) / currentCount);
}

function cardKey(roundIndex: number, matchupId: string | number): string {
  return `${roundIndex}-${matchupId}`;
}

export function Bracket({ rounds }: BracketProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef(new Map<string, HTMLDivElement>());
  const [connectorPaths, setConnectorPaths] = useState<ConnectorPath[]>([]);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || !rounds || rounds.length === 0) {
      setConnectorPaths([]);
      return;
    }

    const recomputePaths = () => {
      const trackRect = track.getBoundingClientRect();
      const paths: ConnectorPath[] = [];

      for (let roundIndex = 0; roundIndex < rounds.length - 1; roundIndex++) {
        const round = rounds[roundIndex];
        const nextRound = rounds[roundIndex + 1];

        round.matchups.forEach((matchup, matchupIndex) => {
          const targetIndex = getTargetIndex(matchupIndex, round.matchups.length, nextRound.matchups.length);
          const targetMatchup = nextRound.matchups[targetIndex];

          const sourceEl = cardRefs.current.get(cardKey(roundIndex, matchup.id));
          const targetEl = cardRefs.current.get(cardKey(roundIndex + 1, targetMatchup.id));
          if (!sourceEl || !targetEl) return;

          const sourceRect = sourceEl.getBoundingClientRect();
          const targetRect = targetEl.getBoundingClientRect();

          const sourceX = sourceRect.right - trackRect.left;
          const sourceY = sourceRect.top + sourceRect.height / 2 - trackRect.top;
          const targetX = targetRect.left - trackRect.left;
          const targetY = targetRect.top + targetRect.height / 2 - trackRect.top;
          const midX = (sourceX + targetX) / 2;

          paths.push({
            key: `${cardKey(roundIndex, matchup.id)}->${targetMatchup.id}`,
            d: `M ${sourceX} ${sourceY} L ${midX} ${sourceY} L ${midX} ${targetY} L ${targetX} ${targetY}`
          });
        });
      }

      setConnectorPaths(paths);
    };

    recomputePaths();

    if (typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(recomputePaths);
    observer.observe(track);
    return () => observer.disconnect();
  }, [rounds]);

  if (!rounds || rounds.length === 0) {
    return null;
  }

  return (
    <Box className="hui-bracket-container">
      <Box className="hui-bracket-track" ref={trackRef}>
        {rounds.map((round, roundIndex) => {
          const isLastRound = roundIndex === rounds.length - 1;

          return (
            <React.Fragment key={roundIndex}>
              {/* Round Column */}
              <Box className="hui-bracket-column">
                <Box className="hui-bracket-column-header">
                  <span className="hui-bracket-column-header-text">
                    {round.title}
                  </span>
                </Box>

                <Box className="hui-bracket-matchup-list">
                  {round.matchups.map((matchup) => (
                    <Box
                      key={matchup.id}
                      ref={(el: HTMLDivElement | null) => {
                        const key = cardKey(roundIndex, matchup.id);
                        if (el) {
                          cardRefs.current.set(key, el);
                        } else {
                          cardRefs.current.delete(key);
                        }
                      }}
                      className="hui-bracket-matchup-card"
                    >
                      <Box className="hui-bracket-matchup-header">
                        {matchup.title}
                      </Box>

                      {matchup.teams.map((team, teamIndex) => (
                        <Box
                          key={teamIndex}
                          className="hui-bracket-matchup-team"
                        >
                          <span className="hui-bracket-matchup-team-name">
                            {team.name}
                          </span>
                          {team.score !== undefined && (
                            <span className="hui-bracket-matchup-team-score">
                              {team.score}
                            </span>
                          )}
                        </Box>
                      ))}

                      {matchup.dateInfo && (
                        <Box className="hui-bracket-matchup-footer">
                          {matchup.dateInfo}
                        </Box>
                      )}
                    </Box>
                  ))}
                </Box>
              </Box>

              {/* Connector spacer column (actual lines are drawn by the overlay below) */}
              {!isLastRound && <Box className="hui-bracket-connector-column" />}
            </React.Fragment>
          );
        })}

        <svg className="hui-bracket-connector-overlay">
          {connectorPaths.map((path) => (
            <path
              key={path.key}
              className="hui-bracket-connector-path"
              d={path.d}
            />
          ))}
        </svg>
      </Box>
    </Box>
  );
}
