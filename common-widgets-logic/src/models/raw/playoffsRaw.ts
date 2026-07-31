type kind = "seed" | "winnerOf";

export interface playoffsRaw {
  playoff?: playoff;
  available_levels?: level[];
}

interface playoff {
  type?: number;
  league_id?: number;
  level_id?: number;
  season_id?: number;
  league_name?: string;
  level_name?: string;
  level_label?: string;
  conf_names?: string[];
  spec?: spec;
  results?: Record<string, result>;
}

interface spec {
  name?: string;
  rounds?: round[];
  slots?: slot[];
  matches?: match[];
}

interface slot {
  id?: string;
  source?: source;
}

interface match {
  id?: string;
  sequence?: number;
  round?: string;
  home?: string;
  away?: string;
  label?: string;
}

interface round {
  id?: string;
  label?: string;
}

interface result {
  sequence?: string;
  game_id?: string;
  formatted_time?: string;
  date?: string;
  location?: string;
  home_team?: string;
  away_team?: string;
  home_id?: string;
  away_id?: string;
  home_goals?: number;
  away_goals?: number;
  home_smlogo?: string;
  away_smlogo?: string;
  game_status?: string;
  scoresheet_link?: string;
  result_string?: string;
}

interface level {
  level_id?: number;
  level_name?: string;
  level_label?: string;
}

interface source {
  kind?: kind;
  rank?: number;
  match?: string;
}