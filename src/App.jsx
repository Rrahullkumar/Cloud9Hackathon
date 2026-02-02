import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Homepage from "./Pages/Homepage.jsx";
import Dashboard from './Pages/Dashboard.jsx';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/:teamId" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
