import axios from 'axios';

const GRID_API_KEY = import.meta.env.VITE_GRID_API_KEY;

// Statistics Feed API (for teamStatistics)
export const statsAPI = axios.create({
  baseURL: import.meta.env.VITE_GRID_API_URL,
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': GRID_API_KEY
  }
});

// Central Data API (for team search, tournaments, series, etc.)
export const centralAPI = axios.create({
  baseURL: import.meta.env.VITE_GRID_CENTRAL_API_URL,
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': GRID_API_KEY
  }
});

// For team search (teams query)
export const queryGridAPI = async (query, variables = {}) => {
  try {
    const response = await centralAPI.post('', {
      query,
      variables
    });
    return response.data;
  } catch (error) {
    console.error('GRID Central API Error:', error);
    throw error;
  }
};

// For statistics (teamStatistics query)
export const queryStatsAPI = async (query, variables = {}) => {
  try {
    const response = await statsAPI.post('', {
      query,
      variables
    });
    return response.data;
  } catch (error) {
    console.error('GRID Stats API Error:', error);
    throw error;
  }
};

// Alias for Central API (used for tournaments, series, players, etc.)
export const queryCentralAPI = queryGridAPI;
