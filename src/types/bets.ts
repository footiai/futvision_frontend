// Shared types for Bets components
export interface Bet {
    id: number;
    matchId: string;
    country: string;
    countryCode: string;
    league: string;
    date: string;
    time: string;
    homeTeam: string;
    awayTeam: string;
    market: string;
    line: string;
    odds: number;
}

export type LastFiveMatch = {
    result: 'W' | 'D' | 'L';
};

export interface MatchStats {
    match_id: string;
    h2h_total_matches: number;
    h2h_home_wins: number;
    h2h_away_wins: number;
    h2h_draws: number;
    h2h_home_avg_first_half_goals: string;
    h2h_home_avg_second_half_goals: string;
    h2h_away_avg_first_half_goals: string;
    h2h_away_avg_second_half_goals: string;
    stats_home_avg_goals_scored: string;
    stats_home_avg_goals_conceded: string;
    stats_home_avg_first_half_goals: string;
    stats_home_avg_second_half_goals: string;
    stats_home_win_rate: string;
    stats_home_attack_efficiency: string;
    stats_home_shot_accuracy: string;
    stats_away_avg_goals_scored: string;
    stats_away_avg_goals_conceded: string;
    stats_away_avg_first_half_goals: string;
    stats_away_avg_second_half_goals: string;
    stats_away_win_rate: string;
    stats_away_attack_efficiency: string;
    stats_away_shot_accuracy: string;
    stats_home_last_five: LastFiveMatch[];
    stats_away_last_five: LastFiveMatch[];
}