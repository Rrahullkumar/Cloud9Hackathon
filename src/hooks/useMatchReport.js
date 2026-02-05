import { useState, useEffect } from 'react';
import { queryStatsAPI } from '../utils/api';

export const useMatchReport = (teamAId, teamBId, tournamentId = null) => {
  const [teamAStats, setTeamAStats] = useState(null);
  const [teamBStats, setTeamBStats] = useState(null);
  const [teamAPlayers, setTeamAPlayers] = useState([]);
  const [teamBPlayers, setTeamBPlayers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!teamAId || !teamBId) {
      setTeamAStats(null);
      setTeamBStats(null);
      return;
    }

    const fetchReportData = async () => {
      setLoading(true);
      setError(null);

      const filterClause = tournamentId 
        ? `filter: { tournamentIds: { in: ["${tournamentId}"] } }`
        : `filter: { timeWindow: LAST_3_MONTHS }`;

      const teamQuery = (teamId) => `
        query TeamStats {
          teamStatistics(teamId: "${teamId}", ${filterClause}) {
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
        const [responseA, responseB] = await Promise.all([
          queryStatsAPI(teamQuery(teamAId)),
          queryStatsAPI(teamQuery(teamBId))
        ]);

        if (responseA.errors || responseB.errors) {
          throw new Error('Failed to fetch team statistics');
        }

        const parseStats = (data) => {
          if (!data?.teamStatistics) return null;
          const stats = data.teamStatistics;
          const winData = stats.game.wins.find(w => w.value === true) || { count: 0, percentage: 0, streak: { current: 0, max: 0 } };
          const lossData = stats.game.wins.find(w => w.value === false) || { count: 0, percentage: 0, streak: { current: 0, max: 0 } };

          return {
            id: stats.id,
            gamesPlayed: stats.game.count,
            wins: winData.count,
            losses: lossData.count,
            winRate: winData.percentage,
            currentStreak: winData.streak.current,
            maxWinStreak: winData.streak.max,
            totalKills: stats.series.kills.sum,
            totalDeaths: stats.segment[0]?.deaths.sum || 0,
            totalAssists: stats.segment[0]?.killAssistsGiven.sum || 0,
            avgKills: stats.series.kills.avg,
            avgDeaths: stats.segment[0]?.deaths.avg || 0,
            avgAssists: stats.segment[0]?.killAssistsGiven.avg || 0,
            minKills: stats.series.kills.min,
            maxKills: stats.series.kills.max,
            kd: (stats.series.kills.sum / (stats.segment[0]?.deaths.sum || 1)).toFixed(2),
            seriesCount: stats.series.count
          };
        };

        setTeamAStats(parseStats(responseA.data));
        setTeamBStats(parseStats(responseB.data));
      } catch (err) {
        console.error('Error fetching report data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReportData();
  }, [teamAId, teamBId, tournamentId]);

  return { teamAStats, teamBStats, teamAPlayers, teamBPlayers, loading, error };
};
