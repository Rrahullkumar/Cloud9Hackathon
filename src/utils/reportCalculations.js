// Advanced calculations for report generation

export const calculateThreatLevel = (stats) => {
  if (!stats) return 0;
  
  const kdWeight = 0.25;
  const wrWeight = 0.35;
  const formWeight = 0.20;
  const experienceWeight = 0.20;
  
  // K/D Score (normalized to 0-100)
  const kdScore = Math.min((parseFloat(stats.kd) / 1.5) * 100, 100);
  
  // Win Rate Score
  const wrScore = stats.winRate;
  
  // Form Score (based on streak)
  const formScore = Math.min(Math.max(50 + (stats.currentStreak * 10), 0), 100);
  
  // Experience Score
  const experienceScore = Math.min((stats.gamesPlayed / 50) * 100, 100);
  
  const threat = (
    kdScore * kdWeight +
    wrScore * wrWeight +
    formScore * formWeight +
    experienceScore * experienceWeight
  );
  
  return Math.round(threat);
};

export const getThreatLabel = (score) => {
  if (score >= 80) return { label: 'CRITICAL', color: 'red', emoji: '🔴' };
  if (score >= 65) return { label: 'HIGH', color: 'orange', emoji: '🟠' };
  if (score >= 45) return { label: 'MEDIUM', color: 'yellow', emoji: '🟡' };
  if (score >= 25) return { label: 'LOW', color: 'green', emoji: '🟢' };
  return { label: 'MINIMAL', color: 'gray', emoji: '⚪' };
};

export const detectPlayerRole = (playerStats, teamStats) => {
  if (!playerStats || !teamStats) return 'Flex';
  
  const avgKills = playerStats.avgKills;
  const avgDeaths = playerStats.avgDeaths;
  const avgAssists = playerStats.avgAssists || 0;
  const kd = parseFloat(playerStats.kd);
  
  const teamAvgKills = teamStats.avgKills;
  const teamAvgDeaths = teamStats.avgDeaths;
  
  // Entry Fragger: High kills, high deaths
  if (avgKills > teamAvgKills * 1.15 && avgDeaths > teamAvgDeaths * 1.1) {
    return 'Entry Fragger';
  }
  
  // Sentinel/Anchor: Good K/D, low deaths
  if (kd > 1.0 && avgDeaths < teamAvgDeaths * 0.85) {
    return 'Sentinel';
  }
  
  // Support/IGL: High assists
  if (avgAssists > avgKills * 0.6) {
    return 'Support';
  }
  
  // Duelist: High K/D
  if (kd > 1.15) {
    return 'Duelist';
  }
  
  // Initiator: Balanced stats
  if (avgAssists > teamAvgKills * 0.4) {
    return 'Initiator';
  }
  
  return 'Flex';
};

export const calculatePlayerThreat = (playerStats) => {
  if (!playerStats) return 0;
  
  const kd = parseFloat(playerStats.kd);
  const kdScore = Math.min((kd / 1.5) * 50, 50);
  
  const killScore = Math.min((playerStats.avgKills / 25) * 30, 30);
  
  const winImpact = playerStats.winRate ? (playerStats.winRate / 100) * 20 : 10;
  
  return Math.round(kdScore + killScore + winImpact);
};

export const predictMatchOutcome = (teamAStats, teamBStats) => {
  if (!teamAStats || !teamBStats) return { winner: null, confidence: 50, score: '0-0' };
  
  const threatA = calculateThreatLevel(teamAStats);
  const threatB = calculateThreatLevel(teamBStats);
  
  const experienceA = Math.min(teamAStats.gamesPlayed / 50, 1);
  const experienceB = Math.min(teamBStats.gamesPlayed / 50, 1);
  
  const formA = Math.max(0, Math.min(1, (teamAStats.currentStreak + 5) / 10));
  const formB = Math.max(0, Math.min(1, (teamBStats.currentStreak + 5) / 10));
  
  const scoreA = threatA * 0.5 + experienceA * 20 + formA * 30;
  const scoreB = threatB * 0.5 + experienceB * 20 + formB * 30;
  
  const total = scoreA + scoreB;
  const probabilityA = (scoreA / total) * 100;
  
  const winner = probabilityA > 50 ? 'A' : 'B';
  const confidence = Math.abs(probabilityA - 50) + 50;
  
  // Predict score based on dominance
  const dominance = Math.abs(probabilityA - 50);
  let predictedScore;
  if (dominance > 25) predictedScore = '2-0';
  else if (dominance > 15) predictedScore = '2-1';
  else predictedScore = '2-1';
  
  return {
    winner,
    confidence: Math.round(confidence),
    probabilityA: Math.round(probabilityA),
    probabilityB: Math.round(100 - probabilityA),
    score: predictedScore
  };
};

export const generateInsights = (teamStats, opponentStats) => {
  const insights = {
    advantages: [],
    weaknesses: [],
    strategies: []
  };
  
  if (!teamStats || !opponentStats) return insights;
  
  // Advantages
  if (parseFloat(teamStats.kd) > parseFloat(opponentStats.kd)) {
    const diff = ((parseFloat(teamStats.kd) - parseFloat(opponentStats.kd)) * 100).toFixed(1);
    insights.advantages.push(`Superior firepower (+${diff}% K/D advantage)`);
  }
  
  if (teamStats.winRate > opponentStats.winRate) {
    const diff = (teamStats.winRate - opponentStats.winRate).toFixed(1);
    insights.advantages.push(`Better win rate (+${diff}% higher)`);
  }
  
  if (teamStats.gamesPlayed > opponentStats.gamesPlayed * 1.5) {
    insights.advantages.push(`Significantly more experience (${teamStats.gamesPlayed} vs ${opponentStats.gamesPlayed} games)`);
  }
  
  if (teamStats.currentStreak > 2) {
    insights.advantages.push(`Strong momentum (${teamStats.currentStreak}-game win streak)`);
  }
  
  // Weaknesses
  if (parseFloat(teamStats.kd) < 1.0) {
    insights.weaknesses.push('Below average K/D ratio');
  }
  
  if (teamStats.winRate < 45) {
    insights.weaknesses.push('Struggling to win games consistently');
  }
  
  if (teamStats.currentStreak < -2) {
    insights.weaknesses.push(`Poor recent form (${Math.abs(teamStats.currentStreak)}-game losing streak)`);
  }
  
  // Strategies against opponent
  if (opponentStats.currentStreak < -2) {
    insights.strategies.push('Exploit opponent\'s low morale from losing streak');
  }
  
  if (parseFloat(opponentStats.kd) < 0.95) {
    insights.strategies.push('Apply aggressive pressure - opponent has weaker firepower');
  }
  
  if (opponentStats.winRate < 40) {
    insights.strategies.push('Maintain composure - opponent struggles to close out games');
  }
  
  return insights;
};

export const getPerformanceTrend = (stats1m, stats3m, stats6m, stats1y) => {
  const data = [
    { period: '1M', wr: stats1m?.winRate || 0 },
    { period: '3M', wr: stats3m?.winRate || 0 },
    { period: '6M', wr: stats6m?.winRate || 0 },
    { period: '1Y', wr: stats1y?.winRate || 0 }
  ].filter(d => d.wr > 0);
  
  if (data.length < 2) return { trend: 'stable', direction: '→' };
  
  const recent = data[0].wr;
  const oldest = data[data.length - 1].wr;
  const diff = recent - oldest;
  
  if (diff > 5) return { trend: 'improving', direction: '↗', color: 'green' };
  if (diff < -5) return { trend: 'declining', direction: '↘', color: 'red' };
  return { trend: 'stable', direction: '→', color: 'gray' };
};
