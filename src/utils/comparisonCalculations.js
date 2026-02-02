export const calculateWinProbability = (teamA, teamB) => {
  if (!teamA || !teamB) return 50;

  const kdWeight = 0.3;
  const wrWeight = 0.4;
  const formWeight = 0.2;
  const consistencyWeight = 0.1;

  // K/D comparison
  const kdA = parseFloat(teamA.kd);
  const kdB = parseFloat(teamB.kd);
  const kdScore = ((kdA - kdB) / (kdA + kdB)) * 100;

  // Win rate comparison
  const wrScore = ((teamA.winRate - teamB.winRate) / 100) * 100;

  // Form (recent streak)
  const formScore = (teamA.currentStreak - teamB.currentStreak) * 5;

  // Consistency (kill variance)
  const varA = (teamA.maxKills - teamA.minKills) / teamA.avgKills;
  const varB = (teamB.maxKills - teamB.minKills) / teamB.avgKills;
  const consistencyScore = ((varB - varA) / (varA + varB)) * 100;

  const probability = 50 + 
    (kdScore * kdWeight) + 
    (wrScore * wrWeight) + 
    (formScore * formWeight) + 
    (consistencyScore * consistencyWeight);

  return Math.max(0, Math.min(100, probability)).toFixed(1);
};

export const calculateMomentumIndex = (stats) => {
  if (!stats) return 0;
  
  // Positive if on win streak, negative if on loss streak
  const streakFactor = stats.currentStreak * 10;
  
  // Higher win rate = more momentum
  const wrFactor = (stats.winRate - 50) / 5;
  
  return (streakFactor + wrFactor).toFixed(1);
};

export const calculateConsistencyScore = (stats) => {
  if (!stats) return 0;
  
  const variance = stats.maxKills - stats.minKills;
  const consistency = 100 - ((variance / stats.avgKills) * 100);
  
  return Math.max(0, Math.min(100, consistency)).toFixed(1);
};

export const calculateClutchFactor = (stats) => {
  if (!stats) return 0;
  
  // Higher K/D = better clutch potential
  const kdFactor = (parseFloat(stats.kd) - 1) * 50;
  
  // Win rate in close games (simulated)
  const closeGameWR = stats.winRate * 0.9; // Assume 90% of overall WR
  
  return Math.max(0, Math.min(100, kdFactor + closeGameWR)).toFixed(1);
};

export const getRadarChartData = (teamA, teamB) => {
  if (!teamA || !teamB) return { categories: [], teamAData: [], teamBData: [] };

  const normalize = (valueA, valueB) => {
    const max = Math.max(valueA, valueB);
    return [
      (valueA / max) * 100,
      (valueB / max) * 100
    ];
  };

  const [kdA, kdB] = normalize(parseFloat(teamA.kd), parseFloat(teamB.kd));
  const [wrA, wrB] = normalize(teamA.winRate, teamB.winRate);
  const [killsA, killsB] = normalize(teamA.avgKills, teamB.avgKills);
  const [assistsA, assistsB] = normalize(teamA.avgAssists, teamB.avgAssists);
  const consA = parseFloat(calculateConsistencyScore(teamA));
  const consB = parseFloat(calculateConsistencyScore(teamB));
  const clutchA = parseFloat(calculateClutchFactor(teamA));
  const clutchB = parseFloat(calculateClutchFactor(teamB));

  return {
    categories: ['K/D Ratio', 'Win Rate', 'Firepower', 'Teamwork', 'Consistency', 'Clutch'],
    teamAData: [kdA, wrA, killsA, assistsA, consA, clutchA],
    teamBData: [kdB, wrB, killsB, assistsB, consB, clutchB]
  };
};

export const getPlaystyleLabel = (stats) => {
  if (!stats) return 'Unknown';
  
  const kd = parseFloat(stats.kd);
  const wr = stats.winRate;
  const consistency = parseFloat(calculateConsistencyScore(stats));
  
  if (kd > 1.1 && wr > 55) return 'Dominant';
  if (kd > 1.0 && consistency > 60) return 'Consistent Performer';
  if (kd > 1.0 && wr < 50) return 'High Risk, High Reward';
  if (kd < 1.0 && wr > 50) return 'Strategic Grinders';
  if (kd < 0.95 && wr < 40) return 'Rebuilding Phase';
  
  return 'Balanced';
};
