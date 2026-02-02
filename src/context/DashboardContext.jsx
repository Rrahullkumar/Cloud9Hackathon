// src/context/DashboardContext.jsx
import { createContext, useContext, useState } from 'react';

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedSection, setSelectedSection] = useState('overview');
  const [selectedTeam, setSelectedTeam] = useState({
    id: '83',
    name: 'Cloud9',
    logoUrl: null,
    gameName: 'VALORANT' 
  });

  return (
    <DashboardContext.Provider value={{ 
      sidebarOpen, 
      setSidebarOpen, 
      selectedSection, 
      setSelectedSection,
      selectedTeam,
      setSelectedTeam
    }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);
