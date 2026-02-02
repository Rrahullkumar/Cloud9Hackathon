import { useState, useEffect } from 'react';
import { queryGridAPI, queryStatsAPI } from '../utils/api';

export const usePlayersData = (teamId) => {
  const [players, setPlayers] = useState([]);
  const [playersStats, setPlayersStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPlayersData = async () => {
      if (!teamId) return;

      setLoading(true);
      setError(null);

      try {
        // Step 1: Get team roster from Central Data API
        const rosterQuery = `
          query GetTeamRoster {
            players(filter: {teamIdFilter: {id: "${teamId}"}}, first: 10) {
              edges {
                node {
                  id
                  nickname
                  title {
                    name
                  }
                }
              }
            }
          }
        `;

        const rosterResponse = await queryGridAPI(rosterQuery);
        
        if (rosterResponse.errors) {
          throw new Error(rosterResponse.errors[0].message);
        }

        const playersList = rosterResponse.data?.players?.edges?.map(edge => edge.node) || [];
        setPlayers(playersList);

        // Step 2: Fetch stats for each player from Statistics Feed API
        const statsPromises = playersList.map(async (player) => {
          const statsQuery = `
            query PlayerStats {
              playerStatistics(playerId: "${player.id}", filter: { timeWindow: LAST_3_MONTHS }) {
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
                  killAssistsGiven {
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
            const statsResponse = await queryStatsAPI(statsQuery);
            if (statsResponse.data?.playerStatistics) {
              const data = statsResponse.data.playerStatistics;
              
              // Parse and calculate metrics
              const winData = data.game.wins.find(w => w.value === true) || { count: 0, percentage: 0 };
              const totalKills = data.series.kills.sum;
              const totalDeaths = data.segment[0]?.deaths.sum || 0;
              const totalAssists = data.segment[0]?.killAssistsGiven.sum || 0;
              const gamesPlayed = data.game.count;

              return {
                playerId: player.id,
                nickname: player.nickname,
                gamesPlayed,
                totalKills,
                totalDeaths,
                totalAssists,
                kd: (totalKills / (totalDeaths || 1)).toFixed(2),
                kda: ((totalKills + totalAssists) / (totalDeaths || 1)).toFixed(2),
                winRate: winData.percentage,
                avgKills: (totalKills / gamesPlayed).toFixed(1),
                avgDeaths: (totalDeaths / gamesPlayed).toFixed(1),
                avgAssists: (totalAssists / gamesPlayed).toFixed(1),
                minKills: data.series.kills.min,
                maxKills: data.series.kills.max,
                avgKillsPerSeries: data.series.kills.avg.toFixed(1),
                seriesCount: data.series.count,
                currentStreak: winData.streak?.current || 0,
                roundsPlayed: data.segment[0]?.count || 0
              };
            }
          } catch (err) {
            console.error(`Error fetching stats for player ${player.id}:`, err);
            return null;
          }
        });

        const statsResults = await Promise.all(statsPromises);
        
        // Filter out null results and convert to object
        const statsMap = {};
        statsResults.forEach(result => {
          if (result) {
            statsMap[result.playerId] = result;
          }
        });

        setPlayersStats(statsMap);
      } catch (err) {
        console.error('Error fetching players data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPlayersData();
  }, [teamId]);

  return { players, playersStats, loading, error };
};
