import { useState, useEffect } from 'react';
import { queryStatsAPI } from '../utils/api';

export const useTeamComparison = (teamAId, teamBId, timeWindow = 'LAST_3_MONTHS') => {
  const [teamAStats, setTeamAStats] = useState(null);
  const [teamBStats, setTeamBStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchComparisonData = async () => {
      if (!teamAId || !teamBId) {
        setTeamAStats(null);
        setTeamBStats(null);
        return;
      }

      setLoading(true);
      setError(null);

      const query = (teamId) => `
        query TeamStats {
          teamStatistics(teamId: "${teamId}", filter: { timeWindow: ${timeWindow} }) {
            id
            series {
              count
              kills { sum avg min max }
            }
            game {
              count
              wins {
                value
                count
                percentage
                streak { min max current }
              }
            }
            segment {
              type
              count
              deaths { sum avg }
              killAssistsGiven { sum avg }
            }
          }
        }
      `;

      try {
        const [responseA, responseB] = await Promise.all([
          queryStatsAPI(query(teamAId)),
          queryStatsAPI(query(teamBId))
        ]);

        if (responseA.errors || responseB.errors) {
          throw new Error('Failed to fetch team statistics');
        }

        const parseTeamStats = (data) => {
          if (!data?.teamStatistics) return null;

          const stats = data.teamStatistics;
          const winData = stats.game.wins.find(w => w.value === true) || { 
            count: 0, percentage: 0, streak: { current: 0, max: 0 } 
          };
          const lossData = stats.game.wins.find(w => w.value === false) || { 
            count: 0, percentage: 0, streak: { current: 0, max: 0 } 
          };

          return {
            id: stats.id,
            gamesPlayed: stats.game.count,
            wins: winData.count,
            losses: lossData.count,
            winRate: winData.percentage,
            currentStreak: winData.streak.current,
            maxWinStreak: winData.streak.max,
            maxLossStreak: lossData.streak.max,
            totalKills: stats.series.kills.sum,
            totalDeaths: stats.segment[0]?.deaths.sum || 0,
            totalAssists: stats.segment[0]?.killAssistsGiven.sum || 0,
            avgKills: stats.series.kills.avg,
            avgDeaths: stats.segment[0]?.deaths.avg || 0,
            avgAssists: stats.segment[0]?.killAssistsGiven.avg || 0,
            minKills: stats.series.kills.min,
            maxKills: stats.series.kills.max,
            kd: (stats.series.kills.sum / (stats.segment[0]?.deaths.sum || 1)).toFixed(2),
            kda: ((stats.series.kills.sum + (stats.segment[0]?.killAssistsGiven.sum || 0)) / 
                  (stats.segment[0]?.deaths.sum || 1)).toFixed(2),
            roundsPlayed: stats.segment[0]?.count || 0,
            seriesCount: stats.series.count
          };
        };

        setTeamAStats(parseTeamStats(responseA.data));
        setTeamBStats(parseTeamStats(responseB.data));
      } catch (err) {
        console.error('Error fetching comparison data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchComparisonData();
  }, [teamAId, teamBId, timeWindow]);

  return { teamAStats, teamBStats, loading, error };
};
