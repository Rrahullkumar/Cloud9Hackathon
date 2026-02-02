import { useState, useEffect } from 'react';
import { queryStatsAPI } from '../utils/api';

export const useTeamStats = (teamId) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeamStats = async () => {
      if (!teamId) return;

      setLoading(true);
      setError(null);

      const query = `
        query TeamStatistics {
          teamStatistics(teamId: "${teamId}", filter: { timeWindow: LAST_3_MONTHS }) {
            id
            series {
              count
              kills {
                sum
                min
                max
                avg
              }
            }
            game {
              count
              wins {
                value
                count
                percentage
                streak {
                  min
                  max
                  current
                }
              }
            }
            segment {
              type
              count
              deaths {
                sum
                min
                max
                avg
              }
            }
          }
        }
      `;

      try {
        const response = await queryStatsAPI(query);

        if (response.errors) {
          throw new Error(response.errors[0].message);
        }

        const data = response.data?.teamStatistics;

        if (!data) {
          throw new Error('No statistics data returned');
        }

        const winData = data.game.wins.find(w => w.value === true) || { count: 0, percentage: 0, streak: { current: 0 } };
        const lossData = data.game.wins.find(w => w.value === false) || { count: 0, percentage: 0 };

        const parsedStats = {
          gamesPlayed: data.game.count,
          winRate: winData.percentage,
          wins: winData.count,
          losses: lossData.count,
          currentStreak: winData.streak.current,
          totalKills: data.series.kills.sum,
          totalDeaths: data.segment[0]?.deaths.sum || 0,
          kd: (data.series.kills.sum / (data.segment[0]?.deaths.sum || 1)).toFixed(2),
          avgKills: data.series.kills.avg.toFixed(1),
          avgDeaths: data.segment[0]?.deaths.avg.toFixed(2),
          roundsPlayed: data.segment[0]?.count || 0,

          minKills: data.series.kills.min,  // ADD THIS
          maxKills: data.series.kills.max   // ADD THIS
        };

        setStats(parsedStats);
      } catch (err) {
        console.error('Error fetching team stats:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamStats();
  }, [teamId]);

  return { stats, loading, error };
};
