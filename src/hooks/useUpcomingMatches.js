import { useState, useEffect } from 'react';
import { queryCentralAPI } from '../utils/api';

export const useUpcomingMatches = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUpcomingMatches = async () => {
      setLoading(true);
      setError(null);

      const now = new Date();
      const next24Hours = new Date(now.getTime() + 24 * 60 * 60 * 1000);

      const query = `
        query GetUpcomingMatches {
          allSeries(
            filter: {
              startTimeScheduled: {
                gte: "${now.toISOString()}"
                lte: "${next24Hours.toISOString()}"
              }
            }
            orderBy: StartTimeScheduled
            first: 10
          ) {
            totalCount
            edges {
              node {
                id
                title {
                  nameShortened
                }
                tournament {
                  nameShortened
                  id
                }
                startTimeScheduled
                format {
                  name
                  nameShortened
                }
                teams {
                  baseInfo {
                    name
                    id
                  }
                  scoreAdvantage
                }
              }
            }
          }
        }
      `;

      try {
        const response = await queryCentralAPI(query);

        if (response.errors) {
          throw new Error(response.errors[0]?.message || 'Failed to fetch matches');
        }

        const matchesData = response.data.allSeries.edges.map(edge => ({
          id: edge.node.id,
          game: edge.node.title.nameShortened,
          tournament: {
            name: edge.node.tournament.nameShortened,
            id: edge.node.tournament.id
          },
          startTime: edge.node.startTimeScheduled,
          format: edge.node.format.nameShortened,
          teams: edge.node.teams.map(team => ({
            name: team.baseInfo.name,
            id: team.baseInfo.id
          }))
        }));

        setMatches(matchesData);
      } catch (err) {
        console.error('Error fetching upcoming matches:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUpcomingMatches();
  }, []);

  return { matches, loading, error };
};
