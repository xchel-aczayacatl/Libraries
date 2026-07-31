import { useEffect, useState } from 'react';
import { ArrowDropDown, CalendarMonthOutlined, DownloadRounded, PictureAsPdfOutlined, SportsHockeyTwoTone } from '@mui/icons-material';
import {
  fetchFromApi,
  getLeagueId,
  getSeasonId,
  mapSchedule,
  mapScheduleDropdown,
  type LeaguesRaw,
  type StandingsRaw,
  type ScheduleRaw
} from '@tts/common-widgets-logic';

import { Box, Text, Container, Badge, Stack, Button, Card, Dropdown, DropdownContent, DropdownItem, DropdownTrigger } from '@tts/common-widgets-ui';
import "@tts/common-widgets-ui/common-ui.css";

const gridTemplate = `
  1fr   /* Game # */
  2fr   /* Date */
  4fr   /* Away */
  1fr   /* GF */
  4fr   /* Home */
  1fr   /* GF */
  2fr   /* Time */
  3fr   /* Buttons */
`;

export function Schedule() {
    const [leaguesData, setLeaguesData] = useState<LeaguesRaw | null>(null);
    const [leaguesError, setLeaguesError] = useState<string | null>(null);
    const [standingsData, setStandingsData] = useState<StandingsRaw | null>(null);
    const [standingsError, setStandingsError] = useState<string | null>(null);
    const [scheduleData, setScheduleData] = useState<ScheduleRaw | null>(null);
    const [scheduleError, setScheduleError] = useState<string | null>(null);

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
        const fetchSchedule = async () => {
            try {
                const additionalQueries: Record<string, string> = {
                    league_id: getLeagueId(),
                    season_id: getSeasonId()
                };

                const data = await fetchFromApi<ScheduleRaw>(
                    'get_schedule',
                    additionalQueries
                );

                setScheduleData(data);
            } catch (err) {
                setScheduleError('Failed to load schedule');
            }
        };

        fetchLeaguesData();
        fetchStandingsData();
        fetchSchedule();
    }, []);

    if (scheduleError || leaguesError || standingsError) {
        return (
            <Box padding="24px">
                <Text variant="body">{scheduleError}</Text>
            </Box>
        );
    }

    if (!scheduleData || !leaguesData || !standingsData) {
        return (
            <Box padding="24px">
                <Text variant="body">Loading schedule...</Text>
            </Box>
        );
    }

    const scheduleWidget = mapSchedule(scheduleData);
    const scheduleDropdown = mapScheduleDropdown(leaguesData, standingsData);
    const seasons = scheduleDropdown.seasons
    let selectedSeason = seasons.find(season => season.seasonId === parseInt(getSeasonId()));
    const months = {
        'Jan': 'January',
        'Feb': 'February',
        'Mar': 'March',
        'Apr': 'April',
        'May': 'May',
        'Jun': 'June',
        'Jul': 'July',
        'Aug': 'August',
        'Sep': 'September',
        'Oct': 'October',
        'Nov': 'November',
        'Dec': 'December',
        'All': 'All Months'
    }
    let selectedMonth = months.All;
    const teams = scheduleDropdown.teams;
    teams.push({ teamId: -1, teamName: 'All Teams' });
    let selectedTeam = teams.find(team => team.teamId === -1);
    const homeAway = {
        'home': 'Home',
        'away': 'Away',
        'all': 'Home/Away'
    }
    let selectedHomeAway = homeAway['all'];
    const statClasses = scheduleDropdown.statClasses;
    let selectedStatClass = statClasses.find(statClass => statClass.statClassName === 'Regular');

    return (
        <Container size='full' style={{margin:'0 auto', display:'flex', justifyContent:'center'}}>
            <Stack spacing='xl' align='center' justify='center' style={{maxWidth:'1200px'}}>
                <Text variant='display' align='center'>All USPHL Games Schedule</Text>
                <Stack direction='row' align='center' justify='space-between'>
                    <Button variant='ghost' leftIcon={<CalendarMonthOutlined htmlColor='#000333'/>}>Download Schedule To iCal</Button>
                    <Dropdown>
                        <DropdownTrigger>
                            <Button variant='outline' rightIcon={<ArrowDropDown htmlColor='#000' />}>{selectedSeason?.seasonName}</Button>
                        </DropdownTrigger>
                        <DropdownContent>
                            {seasons.map(season => (
                                <DropdownItem key={season.seasonId} onSelect={() => {
                                    localStorage.setItem('league_id', season.seasonId.toString());
                                    selectedSeason = season;
                                }}>
                                    {season.seasonName}
                                </DropdownItem>
                            ))}
                        </DropdownContent>
                    </Dropdown>
                    <Dropdown>
                        <DropdownTrigger>
                            <Button variant='outline' rightIcon={<ArrowDropDown htmlColor='#000' />}>{selectedMonth}</Button>
                        </DropdownTrigger>
                        <DropdownContent>
                            {Object.entries(months).map(([key, value]) => (
                                <DropdownItem key={key} onSelect={() => {
                                    localStorage.setItem('month_id', key);
                                    selectedMonth = value;
                                }}>
                                    {value}
                                </DropdownItem>
                            ))}
                        </DropdownContent>
                    </Dropdown>
                    <Dropdown>
                        <DropdownTrigger>
                            <Button variant='outline' rightIcon={<ArrowDropDown htmlColor='#000' />}>{selectedTeam?.teamName}</Button>
                        </DropdownTrigger>
                        <DropdownContent>
                            {teams.map(team => (
                                <DropdownItem key={team.teamId} onSelect={() => {
                                    localStorage.setItem('team_id', team.teamId.toString());
                                    selectedTeam = team;
                                }}>
                                    {team.teamName}
                                </DropdownItem>
                            ))}
                        </DropdownContent>
                    </Dropdown>
                    <Dropdown>
                        <DropdownTrigger>
                            <Button disabled = {selectedTeam?.teamId !== -1} variant='outline' rightIcon={<ArrowDropDown htmlColor='#000' />}>{selectedHomeAway}</Button>
                        </DropdownTrigger>
                        <DropdownContent>
                            {Object.entries(homeAway).map(([key, value]) => (
                                <DropdownItem key={key} onSelect={() => {
                                    localStorage.setItem('home_away_id', key);
                                    selectedHomeAway = value;
                                }}>
                                    {value}
                                </DropdownItem>
                            ))}
                        </DropdownContent>
                    </Dropdown>
                    <Dropdown>
                        <DropdownTrigger>
                            <Button variant='outline' rightIcon={<ArrowDropDown htmlColor='#000' />}>{selectedStatClass?.statClassName}</Button>
                        </DropdownTrigger>
                        <DropdownContent>
                            {statClasses.map(statClass => (
                                <DropdownItem key={statClass.statClassId} onSelect={() => {
                                    localStorage.setItem('stat_class_id', statClass.statClassId.toString());
                                    selectedStatClass = statClass;
                                }}>
                                    {statClass.statClassName}
                                </DropdownItem>
                            ))}
                        </DropdownContent>
                    </Dropdown>
                </Stack>
                <Stack direction='row' align='center' justify='space-evenly' spacing="sm">
                    <Button style={{borderRadius:'16px', padding:'8px clamp(12px, 2%, 16px)'}}>Prev</Button>
                    <Text variant='body'>Page 1 of 1</Text>
                    <Button style={{borderRadius:'16px', padding:'8px clamp(12px, 2%, 16px)'}}>Next</Button>
                </Stack>
                <Box
                    display='flex'
                    direction='column'
                    padding='0px'
                >
                    <Box
                        display="grid"
                        gridTemplateColumns={gridTemplate}
                        gap="lg"
                        placeContent='space-evenly'
                        background="alternative-theme-color"
                        padding="sm"
                    >
                        <Text variant="body" color="secondary-text-color" align='center'>Game #</Text>
                        <Text variant="body" color="secondary-text-color" align='center'>Date</Text>
                        <Text variant="body" color="secondary-text-color" align='center'>Away</Text>
                        <Text variant="body" color="secondary-text-color" align='center'>GF</Text>
                        <Text variant="body" color="secondary-text-color" align='center'>Home</Text>
                        <Text variant="body" color="secondary-text-color" align='center'>GF</Text>
                        <Text variant="body" color="secondary-text-color" align='center'>Time</Text>
                    </Box>
            {scheduleWidget.gamesSchedule.map((game) => (
                <Card variant="outlined" padding='0px'>
                    <Box
                        display="grid"
                        gridTemplateColumns={gridTemplate}
                        align="center"
                        gap="lg"
                        padding="sm"
                        style={{placeItems:'center'}}
                    >
                        <Text variant="body">{game.gameId}</Text>

                        <Stack justify="center">
                            <Text variant="body" align='center'>{game.gameDate}</Text>
                            <Text variant="overline" color="tertiary-theme-color" align='center'>{game.gameLocation}</Text>
                        </Stack>

                        <Text variant="body" align='center'>{game.awayTeamName}</Text>

                        <Badge variant="goals" style={{ padding: '8px', borderRadius: '6px' }}>
                            <Text
                                variant="body"
                                align='center'
                                weight={
                                    game.awayGoals &&
                                    game.homeGoals &&
                                    game.awayGoals > game.homeGoals
                                        ? 700
                                        : 400
                                }
                            >
                                {game.awayGoals}
                            </Text>
                        </Badge>

                        <Text variant="body" align='center'>{game.homeTeamName}</Text>

                        <Badge variant="goals" style={{ padding: '8px', borderRadius: '6px' }}>
                            <Text
                                variant="body"
                                align='center'
                                weight={
                                    game.awayGoals &&
                                    game.homeGoals &&
                                    game.awayGoals < game.homeGoals
                                        ? 700
                                        : 400
                                }
                            >
                                {game.homeGoals}
                            </Text>
                        </Badge>

                        <Stack justify="center">
                            <Badge variant={game.gameStatus === 'NOT STARTED' ? 'upcoming' : 'final'}>
                                <Text variant="caption" color="secondary-text-color">
                                    {game.gameStatus === 'NOT STARTED' ? 'UPCOMING' : 'FINAL'}
                                </Text>
                            </Badge>
                            <Text variant="overline" align='center'>
                                {game.gameResult === '' ? game.gameTime : game.gameResult}
                            </Text>
                        </Stack>
                        <Stack justify='center' direction='row'>
                            <Button variant='ghost' leftIcon={<DownloadRounded htmlColor='#000333'/>}></Button>
                            <Button variant='ghost' leftIcon={<SportsHockeyTwoTone htmlColor='#000333'/>}></Button>
                            <Button variant='ghost' leftIcon={<PictureAsPdfOutlined htmlColor='#de1c34'/>}></Button>
                        </Stack>
                    </Box>
                </Card>
            ))}
                </Box>
            </Stack>
        </Container>
    );
}

export default Schedule;