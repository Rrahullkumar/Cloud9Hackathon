// src/pages/Dashboard.jsx
import { DashboardProvider } from '../context/DashboardContext';
import Topbar from '../Components/DashBoardComponents/Topbar';
import Sidebar from '../Components/DashBoardComponents/Sidebar';
import OverviewSection from '../Components/DashBoardComponents/OverviewSection';
import PerformanceDashboard from '../Components/DashBoardComponents/Performance/PerformanceDashboard';
import { useDashboard } from '../context/DashboardContext';
import PlayersSection from '../Components/DashBoardComponents/PlayersSection/PlayersSection';
import CompareSection from '../Components/DashBoardComponents/CompareSection/CompareSection';
import ReportSection from '../Components/DashBoardComponents/ReportSection/ReportSection';

const DashboardContent = () => {
  const { sidebarOpen, selectedSection } = useDashboard();

  const renderSection = () => {
    switch (selectedSection) {
      case 'overview':
        return <OverviewSection />;
      case 'performance':
        return <PerformanceDashboard />;
      case 'players':
        return <PlayersSection/>;
      case 'compare':
        return <CompareSection/>;
      case 'report':
        return <ReportSection/>;
      default:
        return <OverviewSection />;
    }
  };

  return (
    <div className="min-h-screen">
      <Topbar />
      <Sidebar />
      
      <main 
        className={`pt-16 transition-all duration-300 ${
          sidebarOpen ? 'ml-64' : 'ml-20'
        }`}
      >
        <div className="p-8">
          <div className="max-w-7xl mx-auto">
            {renderSection()}
          </div>
        </div>
      </main>
    </div>
  );
};

const Dashboard = () => {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
};

export default Dashboard;
