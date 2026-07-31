import { useEffect, useState } from 'react';
import {
  fetchFromApi,
  getLeagueId,
  getSeasonId,
  mapStandings,
  //mapStandingsDropdown,
  type LeaguesRaw,
  type StandingsRaw,
  type SpecialTeamsStatsRaw,
} from '@tts/common-widgets-logic';

import { Container, Box, TableContainer, Table, TableHeader, TableBody, TableRow, TableCell, TableHeaderCell, Text } from '@tts/common-widgets-ui';
import "@tts/common-widgets-ui/common-ui.css";

export function Standings() {
    const [leaguesData, setLeaguesData] = useState<LeaguesRaw | null>(null);
    const [leaguesError, setLeaguesError] = useState<string | null>(null);
    const [standingsData, setStandingsData] = useState<StandingsRaw | null>(null);
    const [standingsError, setStandingsError] = useState<string | null>(null);
    const [specialTeamsData, setSpecialTeamsData] = useState<SpecialTeamsStatsRaw | null>(null);
    const [specialTeamsError, setSpecialTeamsError] = useState<string | null>(null);

    useEffect(() => {
        const fetchLeaguesData = async () => {
            try {
                const additionalQueries: Record<string, string> = {
                    league_id: getLeagueId()
                };
            const data = await fetchFromApi<LeaguesRaw>(
                'get_leagues',
                additionalQueries
            );
            setLeaguesData(data);
            } catch (err) {
                setLeaguesError('Failed to load leagues');
            }
        };
        const fetchStandingsData = async () => {
            try {
                const additionalQueries: Record<string, string> = {
                    league_id: getLeagueId(),
                    season_id: getSeasonId()
                };
            const data = await fetchFromApi<StandingsRaw>(
                'get_standings',
                additionalQueries
            );
            setStandingsData(data);
            } catch (err) {
                setStandingsError('Failed to load standings');
            }
        };
        const fetchSpecialTeamsData = async () => {
            try {
                const additionalQueries: Record<string, string> = {
                    league_id: getLeagueId(),
                    season_id: getSeasonId()
                };
            const data = await fetchFromApi<SpecialTeamsStatsRaw>(
                'get_special_teams_stats',
                additionalQueries
            );
            setSpecialTeamsData(data);
            } catch (err) {
                setSpecialTeamsError('Failed to load special teams data');
            }
        };
        fetchLeaguesData();
        fetchStandingsData();
        fetchSpecialTeamsData();
    }, []);

    if (standingsError || leaguesError || specialTeamsError) {
        return (
            <Box padding="24px">
                <p>{standingsError}</p>
                <p>{leaguesError}</p>
                <p>{specialTeamsError}</p>
            </Box>
        );
    }
    
    if (!standingsData || !leaguesData || !specialTeamsData) {
        return (
            <Box padding="24px">
                <p>Loading standings...</p>
            </Box>
        );
    }

    console.log('Leagues Data:', leaguesData);
    console.log('Standings Data:', standingsData);
    console.log('Special Teams Data:', specialTeamsData);

    const standingsWidget = mapStandings(standingsData, specialTeamsData)
    for(let team of standingsWidget.teams) {
        console.log(`Team: ${team.teamName}, PP%: ${team.powerPlayPercentage}, PK%: ${team.penaltyKillPercentage}`);
    }

    return (
        <Container size='full' style={{margin:'0 auto', display:'flex', justifyContent:'center'}}>
            <TableContainer width="1200px">
                <Table striped={true} hoverable={false} compact={true}>
                    <TableHeader>
                        <TableRow background='alternative-theme-color'>
                            <TableHeaderCell columnId={'team'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>Team Name</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'playoffs'} align='center' padding='6px'>
                                {""}
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'gamesPlayed'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>GP</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'wins'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>W</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'losses'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>L</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'otLosses'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>OTL</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'soLosses'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>SOL</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'points'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>PTS</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'pointsPercentage'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>PTS%</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'regularWins'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>ROW</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'otWins'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>OTW</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'soWins'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>SOW</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'goalsFor'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>GF</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'goalsAgainst'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>GA</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'powerPlayPercentage'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>PP%</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'penaltyKillPercentage'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>PK%</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'streak'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>Streak</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'past10Games'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>P10</Text>
                            </TableHeaderCell>
                            <TableHeaderCell columnId={'pim'} align='center' padding='6px'>
                                <Text variant='body' color='secondary-text-color' weight={600}>PIM</Text>
                            </TableHeaderCell>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {standingsWidget.teams.map(team => (
                            <TableRow key={team.teamId}>
                                <TableCell align='center' padding='4px' columnId={'teamName'}>
                                    <Text variant='body' weight={500}>{team.teamName}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'playoffFlag'}>
                                    <Text variant='caption' weight={200}>{team.playoffFlag}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'gamesPlayed'}>
                                    <Text variant='caption' weight={200}>{team.gamesPlayed}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'wins'}>
                                    <Text variant='caption' weight={200}>{team.totalWins}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'losses'}>
                                    <Text variant='caption' weight={200}>{team.regularLosses}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'otLosses'}>
                                    <Text variant='caption' weight={200}>{team.otLosses}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'soLosses'}>
                                    <Text variant='caption' weight={200}>{team.soLosses}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'points'}>
                                    <Text variant='caption' weight={200}>{team.points}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'pointsPercentage'}>
                                    <Text variant='caption' weight={200}>{team.pointsPercentage}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'regularWins'}>
                                    <Text variant='caption' weight={200}>{team.regularWins}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'otWins'}>
                                    <Text variant='caption' weight={200}>{team.otWins}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'soWins'}>
                                    <Text variant='caption' weight={200}>{team.soWins}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'goalsFor'}>
                                    <Text variant='caption' weight={200}>{team.goalsFor}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'goalsAgainst'}>
                                    <Text variant='caption' weight={200}>{team.goalsAgainst}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'powerPlayPercentage'}>
                                    <Text variant='caption' weight={200}>{team.powerPlayPercentage}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'penaltyKillPercentage'}>
                                    <Text variant='caption' weight={200}>{team.penaltyKillPercentage}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'streak'}>
                                    <Text variant='caption' weight={200}>{team.teamStreak}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'past10Games'}>
                                    <Text variant='caption' weight={200}>{team.teamPast10Games}</Text>
                                </TableCell>
                                <TableCell align='center' padding='4px' columnId={'pim'}>
                                    <Text variant='caption' weight={200}>{team.teamPims}</Text>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    );
}

export default Standings;