export const generateAIInsights = (teamAStats, teamBStats, teamAName, teamBName) => {
  const insights = [];
  
  if (!teamAStats || !teamBStats) return insights;
  
  const kdDiff = parseFloat(teamAStats.kd) - parseFloat(teamBStats.kd);
  const wrDiff = teamAStats.winRate - teamBStats.winRate;
  const expDiff = teamAStats.gamesPlayed - teamBStats.gamesPlayed;
  
  // Overall assessment
  if (wrDiff > 10) {
    insights.push({
      type: 'advantage',
      text: `${teamAName} has a significant win rate advantage (+${wrDiff.toFixed(1)}%), indicating superior consistency.`
    });
  }
  
  // Experience factor
  if (expDiff > 15) {
    insights.push({
      type: 'info',
      text: `${teamAName} has ${expDiff} more games played, providing crucial tournament experience.`
    });
  } else if (expDiff < -15) {
    insights.push({
      type: 'warning',
      text: `${teamBName} has significantly more experience (${Math.abs(expDiff)} games), which could be decisive.`
    });
  }
  
  // Form analysis
  if (teamAStats.currentStreak > 2) {
    insights.push({
      type: 'success',
      text: `${teamAName} is riding a ${teamAStats.currentStreak}-game win streak. Momentum is strongly in their favor.`
    });
  } else if (teamAStats.currentStreak < -2) {
    insights.push({
      type: 'danger',
      text: `${teamAName} is on a ${Math.abs(teamAStats.currentStreak)}-game losing streak. Team morale may be compromised.`
    });
  }
  
  if (teamBStats.currentStreak < -3) {
    insights.push({
      type: 'opportunity',
      text: `${teamBName} is vulnerable after ${Math.abs(teamBStats.currentStreak)} consecutive losses. Prime opportunity to capitalize.`
    });
  }
  
  // Firepower comparison
  if (kdDiff > 0.1) {
    insights.push({
      type: 'advantage',
      text: `${teamAName} has superior individual skill (K/D: ${teamAStats.kd} vs ${teamBStats.kd}). Expect them to win more duels.`
    });
  } else if (kdDiff < -0.1) {
    insights.push({
      type: 'warning',
      text: `${teamBName} has the firepower advantage (K/D: ${teamBStats.kd} vs ${teamAStats.kd}). Individual mechanics favor them.`
    });
  }
  
  // Close matchup
  if (Math.abs(wrDiff) < 5 && Math.abs(kdDiff) < 0.05) {
    insights.push({
      type: 'info',
      text: 'This is an extremely close matchup. Expect a competitive series that could go either way.'
    });
  }
  
  return insights;
};

export const generateCounterStrategies = (opponentStats, opponentName) => {
  const strategies = [];
  
  if (!opponentStats) return strategies;
  
  // Based on win rate
  if (opponentStats.winRate < 40) {
    strategies.push({
      priority: 'high',
      strategy: 'Maintain Pressure',
      description: `${opponentName} struggles to win consistently (${opponentStats.winRate.toFixed(1)}% WR). Keep aggressive tempo to prevent their comeback.`
    });
  }
  
  // Based on K/D
  if (parseFloat(opponentStats.kd) < 0.95) {
    strategies.push({
      priority: 'high',
      strategy: 'Win Duels Aggressively',
      description: `Their K/D of ${opponentStats.kd} indicates weaker individual skill. Take more aim duels with confidence.`
    });
  }
  
  // Based on streak
  if (opponentStats.currentStreak < -2) {
    strategies.push({
      priority: 'medium',
      strategy: 'Exploit Low Morale',
      description: `${Math.abs(opponentStats.currentStreak)}-game losing streak suggests mental weakness. Apply early pressure to tilt them further.`
    });
  }
  
  // Based on experience
  if (opponentStats.gamesPlayed < 10) {
    strategies.push({
      priority: 'medium',
      strategy: 'Use Experienced Plays',
      description: `Limited experience (${opponentStats.gamesPlayed} games). Use complex strategies they may not have encountered.`
    });
  }
  
  // Generic good strategy
  strategies.push({
    priority: 'low',
    strategy: 'Focus on Fundamentals',
    description: 'Maintain good communication, trade kills effectively, and play to your team\'s strengths.'
  });
  
  return strategies;
};
