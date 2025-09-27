import { Bet } from '../types/bets';

export const mockBets: Bet[] = [
    { id: 1, matchId: "9288510", country: 'England', countryCode: 'GB', league: 'Premier League', date: '2025-09-21', time: '12:30', homeTeam: 'Arsenal', awayTeam: 'Tottenham', market: 'Both Teams to Score', line: 'Yes', odds: 1.66 },
    { id: 2, matchId: "10388500", country: 'Spain', countryCode: 'ES', league: 'La Liga', date: '2025-09-21', time: '20:00', homeTeam: 'Real Madrid', awayTeam: 'Atl. Madrid', market: '1x2', line: 'Real Madrid', odds: 1.95 },
    { id: 3, matchId: "10715500", country: 'Germany', countryCode: 'DE', league: 'Bundesliga', date: '2025-09-21', time: '14:30', homeTeam: 'Bayern Munich', awayTeam: 'B. Dortmund', market: 'Total Goals', line: 'Over 3.5', odds: 2.20 },
    { id: 4, matchId: "4", country: 'Italy', countryCode: 'IT', league: 'Serie A', date: '2025-09-22', time: '19:45', homeTeam: 'Inter Milan', awayTeam: 'Juventus', market: 'Goals 1st Half', line: 'Over 0.5', odds: 1.40 },
    { id: 5, matchId: "5", country: 'Brazil', countryCode: 'BR', league: 'Brasileirão', date: '2025-09-22', time: '16:00', homeTeam: 'Flamengo', awayTeam: 'Palmeiras', market: '1x2', line: 'Draw', odds: 3.20 },
    { id: 6, matchId: "6", country: 'France', countryCode: 'FR', league: 'Ligue 1', date: '2025-09-23', time: '20:00', homeTeam: 'PSG', awayTeam: 'Olympique Lyon', market: 'Total Goals', line: 'Under 2.5', odds: 2.50 },
    { id: 7, matchId: "7", country: 'Portugal', countryCode: 'PT', league: 'Primeira Liga', date: '2025-09-23', time: '20:30', homeTeam: 'Benfica', awayTeam: 'FC Porto', market: 'Both Teams to Score', line: 'No', odds: 2.00 },
    { id: 8, matchId: "8", country: 'Netherlands', countryCode: 'NL', league: 'Eredivisie', date: '2025-09-24', time: '15:45', homeTeam: 'Ajax', awayTeam: 'Feyenoord', market: 'Goals 2nd Half', line: 'Over 1.5', odds: 1.85 },
];