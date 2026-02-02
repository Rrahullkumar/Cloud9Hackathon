// src/components/DashBoardComponents/Sidebar.jsx
import { useDashboard } from '../../context/DashboardContext';
import { GiFlamer } from "react-icons/gi";
import { 
  FiHome, 
  FiActivity, 
  FiUsers, 
  FiAlertTriangle, 
  FiCrosshair, 
  FiFileText 
} from 'react-icons/fi';

const Sidebar = () => {
  const { sidebarOpen, selectedSection, setSelectedSection } = useDashboard();
  
  

  const menuItems = [
    { id: 'overview', icon: FiHome, label: 'Overview' },
    { id: 'performance', icon: FiActivity, label: 'Performance' },
    { id: 'players', icon: FiUsers, label: 'Players' },
    { id: 'weaknesses', icon: FiAlertTriangle, label: 'Weaknesses' },
    { id: 'compare', icon: FiCrosshair, label: 'Compare' },
    { id: 'report', icon: FiFileText, label: 'Report' }
  ];

  return (
    <aside 
      className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-200 transition-all duration-300 z-50 ${
        sidebarOpen ? 'w-64' : 'w-20'
      }`}
    >
      {/* Logo Section */}
      <div className="h-16 flex items-center justify-center border-b border-gray-200">
        {sidebarOpen ? (
          <div className="flex items-center gap-2">
            <GiFlamer />
            <span className="font-bold text-xl bg-linear-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              FLAME
            </span>
          </div>
        ) : (
          <GiFlamer />
        )}
      </div>

      {/* Navigation */}
      <nav className="py-6">
        <ul className="space-y-2 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setSelectedSection(item.id)}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all ${
                    selectedSection === item.id
                      ? 'bg-orange-500 text-white '
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <Icon className="text-xl shrink-0" />
                  {sidebarOpen && (
                    <span className="font-medium text-sm">
                      {item.label}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
