import { useState } from 'react';
import { queryGridAPI } from '../utils/api';

export const useTeamSearch = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState(null);

  const searchTeams = async (teamName) => {
    if (!teamName || teamName.trim().length < 2) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    setError(null);

    const query = `
      query SearchTeams {
        teams(filter: { name: { contains: "${teamName}" } }, first: 10) {
          edges {
            node {
              id
              name
              logoUrl
              externalLinks {
                dataProvider {
                  name
                }
              }
            }
          }
        }
      }
    `;

    try {
      const response = await queryGridAPI(query);
      
      if (response.errors) {
        throw new Error(response.errors[0].message);
      }

      const teams = response.data?.teams?.edges?.map(edge => ({
        ...edge.node,
        gameName: edge.node.externalLinks?.[0]?.dataProvider?.name || 'ESPORTS'
      })) || [];
      
      setSearchResults(teams);
      return teams;
    } catch (err) {
      console.error('Search error:', err);
      setError(err.message);
      setSearchResults([]);
      return [];
    } finally {
      setIsSearching(false);
    }
  };

  return { searchResults, isSearching, error, searchTeams };
};
