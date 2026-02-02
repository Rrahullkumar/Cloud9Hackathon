import React from 'react';
import { IoTrendingUp, IoTrendingDown } from 'react-icons/io5';

const StreakAnalysis = ({ stats }) => {
  // Get streak data from API
  const winData = stats.wins || 0;
  const lossData = stats.losses || 0;
  const currentStreak = stats.currentStreak || 0;
  
  // Extract max streaks from API (assuming you have this in stats)
  // If not available in current stats, you'll need to add these fields to useTeamStats
  const maxWinStreak = stats.maxWinStreak || Math.abs(currentStreak > 0 ? currentStreak : 0);
  const maxLossStreak = stats.maxLossStreak || Math.abs(currentStreak < 0 ? Math.abs(currentStreak) : 0);
  
  const isWinStreak = currentStreak > 0;
  const streakLength = Math.abs(currentStreak);

  // Reconstruct match history (simplified)
  const reconstructMatches = () => {
    const matches = [];
    const totalGames = stats.gamesPlayed;
    
    const currentStreakType = isWinStreak ? 'W' : 'L';
    
    // Add games before streak
    const remainingGames = totalGames - streakLength;
    const remainingWins = isWinStreak ? winData - streakLength : winData;
    const remainingLosses = !isWinStreak ? lossData - streakLength : lossData;
    
    for (let i = 0; i < remainingGames; i++) {
      matches.push(i < remainingWins ? 'W' : 'L');
    }
    
    // Add current streak at the end
    for (let i = 0; i < streakLength; i++) {
      matches.push(currentStreakType);
    }
    
    return matches;
  };

  const matches = reconstructMatches();

  // Determine momentum
  const getMomentum = () => {
    if (isWinStreak && streakLength >= 2) {
      return { label: 'Positive', color: 'text-emerald-600', bg: 'bg-emerald-50', icon: IoTrendingUp };
    } else if (!isWinStreak && streakLength >= 2) {
      return { label: 'Negative', color: 'text-rose-600', bg: 'bg-rose-50', icon: IoTrendingDown };
    }
    return { label: 'Neutral', color: 'text-slate-600', bg: 'bg-slate-50', icon: IoTrendingUp };
  };

  const momentum = getMomentum();
  const MomentumIcon = momentum.icon;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Streak Analysis</h3>
          <p className="text-sm text-slate-500 mt-1">Recent performance trends</p>
        </div>
        <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${momentum.bg}`}>
          <MomentumIcon className={`text-lg ${momentum.color}`} />
          <span className={`text-sm font-semibold ${momentum.color}`}>
            {momentum.label}
          </span>
        </div>
      </div>

  

      {/* Match History Timeline */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-slate-700 mb-3">
          Last {matches.length} Matches
        </p>
        <div className="flex gap-2">
          {matches.map((result, index) => (
            <div
              key={index}
              className={`flex-1 h-14 rounded-lg flex items-center justify-center font-bold text-white text-sm transition-all hover:scale-105 ${
                result === 'W'
                  ? 'bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-sm shadow-emerald-500/30'
                  : 'bg-gradient-to-br from-rose-500 to-rose-600 shadow-sm shadow-rose-500/30'
              }`}
            >
              {result}
            </div>
          ))}
        </div>
      </div>

      {/* Performance Insight */}
      <div className={`p-5 rounded-xl border ${
        isWinStreak && streakLength >= 2
          ? 'bg-emerald-50/50 border-emerald-200'
          : !isWinStreak && streakLength >= 2
          ? 'bg-rose-50/50 border-rose-200'
          : 'bg-slate-50 border-slate-200'
      }`}>
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-lg ${
            isWinStreak && streakLength >= 2
              ? 'bg-emerald-100'
              : !isWinStreak && streakLength >= 2
              ? 'bg-rose-100'
              : 'bg-slate-100'
          }`}>
            <IoTrendingUp className={`text-lg ${
              isWinStreak && streakLength >= 2
                ? 'text-emerald-600'
                : !isWinStreak && streakLength >= 2
                ? 'text-rose-600'
                : 'text-slate-600'
            }`} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-900 mb-1">
              Performance Insight
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              {isWinStreak && streakLength >= 2
                ? `Team is building momentum with ${streakLength} consecutive wins. Confidence is high and performance trending upward.`
                : !isWinStreak && streakLength >= 2
                ? `Team is experiencing difficulties with ${streakLength} consecutive losses. Focus on regrouping and strategy adjustment.`
                : 'Team performance is stable with no significant streak. Consistent play with balanced results.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreakAnalysis;
