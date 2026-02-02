import { IoFlame, IoSnow } from 'react-icons/io5';
import { MdTrendingUp, MdTrendingFlat, MdTrendingDown } from 'react-icons/md';

const CurrentFormCard = ({ winRate, currentStreak, gamesPlayed }) => {
  const getFormStatus = () => {
    if (winRate >= 70) {
      return {
        status: 'Hot',
        icon: <IoFlame className="w-6 h-6" />,
        color: 'from-red-500 to-orange-500',
        bgColor: 'bg-red-50',
        borderColor: 'border-red-200',
        textColor: 'text-red-600',
        iconBg: 'bg-red-100',
        trendIcon: <MdTrendingUp className="w-4 h-4" />,
        trend: 'Dominating',
        badge: 'On Fire'
      };
    } else if (winRate >= 50) {
      return {
        status: 'Warm',
        icon: <IoFlame className="w-6 h-6" />,
        color: 'from-yellow-500 to-orange-500',
        bgColor: 'bg-yellow-50',
        borderColor: 'border-yellow-200',
        textColor: 'text-yellow-600',
        iconBg: 'bg-yellow-100',
        trendIcon: <MdTrendingFlat className="w-4 h-4" />,
        trend: 'Stable',
        badge: 'Steady'
      };
    } else {
      return {
        status: 'Cold',
        icon: <IoSnow className="w-6 h-6" />,
        color: 'from-blue-500 to-cyan-500',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        textColor: 'text-blue-600',
        iconBg: 'bg-blue-100',
        trendIcon: <MdTrendingDown className="w-4 h-4" />,
        trend: 'Struggling',
        badge: 'Vulnerable'
      };
    }
  };

  const form = getFormStatus();

  return (
    <div className={`bg-white border ${form.borderColor} rounded-xl p-5 shadow-sm transition-all hover:shadow-md`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`${form.iconBg} rounded-lg p-2.5 ${form.textColor}`}>
            {form.icon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-gray-900 font-semibold text-base">Current Form</h3>
              <span className={`${form.textColor} font-bold text-sm`}>{form.status}</span>
            </div>
            <div className={`flex items-center gap-1 mt-0.5 ${form.textColor} text-xs font-medium`}>
              {form.trendIcon}
              <span>{form.trend}</span>
            </div>
          </div>
        </div>

        <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${form.color} text-white text-[10px] font-semibold uppercase tracking-wide`}>
          {form.badge}
        </div>
      </div>
      
      <div className="space-y-1.5 pt-3 border-t border-gray-100">
        <p className="text-gray-700 text-xs">
          {currentStreak > 0 ? `Won last ${currentStreak} game${currentStreak > 1 ? 's' : ''}` : 'Currently on losing streak'}
          <span className="text-gray-400 mx-1">•</span>
          Win rate: <span className="font-semibold text-gray-900">{winRate.toFixed(1)}%</span>
        </p>
        <p className="text-gray-500 text-[11px]">
          Based on {gamesPlayed} games in last 3 months
        </p>
      </div>
    </div>
  );
};

export default CurrentFormCard;
