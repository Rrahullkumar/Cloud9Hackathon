import { useLocation } from 'react-router-dom';
import { DashboardProvider } from '../context/DashboardContext';
import Topbar from '../Components/DashBoardComponents/Topbar';
import Sidebar from '../Components/DashBoardComponents/Sidebar';
import OverviewSection from '../Components/DashBoardComponents/OverviewSection';
import PerformanceDashboard from '../Components/DashBoardComponents/Performance/PerformanceDashboard';
import { useDashboard } from '../context/DashboardContext';
import PlayersSection from '../Components/DashBoardComponents/PlayersSection/PlayersSection';
import CompareSection from '../Components/DashBoardComponents/CompareSection/CompareSection';
import ReportSection from '../Components/DashBoardComponents/ReportSection/ReportSection';
import { useEffect } from 'react';

const DashboardContent = () => {
  const { sidebarOpen, selectedSection } = useDashboard();
  const location = useLocation();

  // Handle team passed from homepage
  useEffect(() => {
    if (location.state?.selectedTeam && location.state?.fromHomepage) {
      const { selectedTeam } = location.state;
      
      // Store in sessionStorage so it persists across refreshes
      sessionStorage.setItem('preselectedTeam', JSON.stringify(selectedTeam));
      
      console.log('Team received from homepage:', selectedTeam);
      
      // Clear the navigation state to prevent re-triggering
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const renderSection = () => {
    switch (selectedSection) {
      case 'overview':
        return <OverviewSection />;
      case 'performance':
        return <PerformanceDashboard />;
      case 'players':
        return <PlayersSection />;
      case 'compare':
        return <CompareSection />;
      case 'report':
        return <ReportSection />;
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
