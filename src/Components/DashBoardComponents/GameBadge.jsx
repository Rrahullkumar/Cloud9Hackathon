import { SiValorant, SiLeagueoflegends, SiCounterstrike } from 'react-icons/si';
import { IoGameController } from 'react-icons/io5';

const GameBadge = ({ gameName = 'ESPORTS' }) => {
  const getGameConfig = () => {
    const name = gameName.toLowerCase();
    
    if (name.includes('valorant')) {
      return {
        icon: <SiValorant className="w-5 h-5 text-white" />,
        name: 'VALORANT',
        gradient: 'from-red-500 to-orange-500'
      };
    }
    
    if (name.includes('league') || name.includes('lol')) {
      return {
        icon: <SiLeagueoflegends className="w-5 h-5 text-white" />,
        name: 'LEAGUE OF LEGENDS',
        gradient: 'from-blue-500 to-purple-500'
      };
    }
    
    if (name.includes('counter') || name.includes('cs')) {
      return {
        icon: <SiCounterstrike className="w-5 h-5 text-white" />,
        name: 'CS2',
        gradient: 'from-yellow-500 to-orange-500'
      };
    }
    
    return {
      icon: <IoGameController className="w-5 h-5 text-white" />,
      name: 'ESPORTS',
      gradient: 'from-gray-500 to-gray-600'
    };
  };

  const gameConfig = getGameConfig();

  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${gameConfig.gradient} rounded-lg`}>
      {gameConfig.icon}
      <span className="text-white font-bold text-sm uppercase tracking-wider">
        {gameConfig.name}
      </span>
    </div>
  );
};

export default GameBadge;
