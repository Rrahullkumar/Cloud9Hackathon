import { useState, useEffect } from 'react';
import { queryStatsAPI } from '../utils/api';

export const useTournamentStats = (teamId, tournamentId) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!teamId || !tournamentId) {
      setStats(null);
      return;
    }

    const fetchTournamentStats = async () => {
      setLoading(true);
      setError(null);

      const query = `
        query TournamentStats {
          teamStatistics(teamId: "${teamId}", filter: { tournamentIds: { in: ["${tournamentId}"] } }) {
            id
            series { count kills { sum avg min max } }
            game {
              count
              wins {
                value count percentage
                streak { min max current }
              }
            }
            segment {
              type count
              deaths { sum avg }
              killAssistsGiven { sum avg }
            }
          }
        }
      `;

      try {
        const response = await queryStatsAPI(query);

        if (response.errors) {
          throw new Error('Failed to fetch tournament statistics');
        }

        const data = response.data.teamStatistics;
        if (!data) {
          setStats(null);
          return;
        }

        const winData = data.game.wins.find(w => w.value === true) || { count: 0, percentage: 0 };

        setStats({
          gamesPlayed: data.game.count,
          winRate: winData.percentage,
          kd: (data.series.kills.sum / (data.segment[0]?.deaths.sum || 1)).toFixed(2),
          avgKills: data.series.kills.avg
        });
      } catch (err) {
        console.error('Error fetching tournament stats:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTournamentStats();
  }, [teamId, tournamentId]);

  return { stats, loading, error };
};
