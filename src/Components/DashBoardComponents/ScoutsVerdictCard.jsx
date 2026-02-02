import { AiFillStar } from 'react-icons/ai';
import { RiUserSearchLine } from 'react-icons/ri';

const ScoutsVerdictCard = ({ stats }) => {
  const generateVerdict = () => {
    const { winRate, kd, gamesPlayed, currentStreak } = stats;
    
    let verdict = '';
    let confidence = 5;
    
    if (kd >= 1.0 && winRate < 50) {
      verdict = `Shows mechanical skill (${kd} K/D) but struggles to close games (${winRate}% WR). Exploit late-game weakness.`;
      confidence = 4;
    } else if (winRate < 40) {
      verdict = `Low win rate (${winRate}%) indicates consistent struggles. Easy matchup - press advantage early.`;
      confidence = 5;
    } else if (currentStreak <= 0 && winRate < 50) {
      verdict = `Currently on losing streak with ${winRate}% win rate. Team morale likely low - capitalize on mistakes.`;
      confidence = 4;
    } else if (winRate >= 70) {
      verdict = `Dominant performance with ${winRate}% win rate. Strong opponent - prepare counter-strategies.`;
      confidence = 5;
    } else if (gamesPlayed < 5) {
      verdict = `Limited activity (${gamesPlayed} games). Inconsistent practice may lead to rusty gameplay.`;
      confidence = 3;
    } else {
      verdict = `Balanced stats with ${winRate}% win rate and ${kd} K/D. Standard matchup - execution will decide outcome.`;
      confidence = 4;
    }
    
    return { verdict, confidence };
  };

  const { verdict, confidence } = generateVerdict();

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center">
            <RiUserSearchLine className="w-5 h-5 text-orange-500" />
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-900 font-semibold text-sm uppercase tracking-wide">Scout's Verdict</h3>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider">Confidence</span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <AiFillStar 
                    key={i} 
                    className={`w-3 h-3 ${i < confidence ? 'text-orange-400' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
            </div>
          </div>
          <p className="text-gray-700 text-sm leading-relaxed">
            {verdict}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ScoutsVerdictCard;
