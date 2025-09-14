import { AnimatePresence } from 'framer-motion';
import { Route, BrowserRouter as Router, Routes, useLocation } from 'react-router-dom';
import './App.css';
import Sidebar from './components/communityUsersDashboard/Sidebar';
import './index.css';
// import SignupForm from './components/SignupForm';
import { useEffect, useState } from 'react';
import { ThemeToggle } from './components/communityUsersDashboard/ThemeToggle';
import Dashboard from './pages/Dashboard';
import Feedback from './pages/Feedback';
import MyClaim from './pages/MyClaim';
import Profile from './pages/Profile';
import Schemes from './pages/Schemes';
import VillageAssets from './pages/VillageAssets';
import GramSabhaDashboard from './pages/gramSabhaDashboard/Dashboard';

function AppContent() {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    // On desktop, sidebar should be open by default
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };

    // Set initial state
    handleResize();

    // Add event listener
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Check if we're on the Gram Sabha Dashboard route
  const isGramSabhaRoute = location.pathname === '/gram-sabha-dashboard';

  // If we're on the Gram Sabha Dashboard, render it directly without the community layout
  if (isGramSabhaRoute) {
    return <GramSabhaDashboard />;
  }

  // Otherwise, use the community users layout
  return (
    <div className="h-screen flex bg-gray-50 dark:bg-gray-900">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="fixed top-4 right-4 z-50">
          <ThemeToggle />
        </div>
        <main className="flex-1 overflow-auto p-6">
          <AnimatePresence mode="wait">
            <div key={location.pathname}>
              <Routes location={location}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/my-claim" element={<MyClaim />} />
                <Route path="/village-assets" element={<VillageAssets />} />
                <Route path="/schemes" element={<Schemes />} />
                <Route path="/feedback" element={<Feedback />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/gram-sabha-dashboard" element={<GramSabhaDashboard />} />
              </Routes>
            </div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppContent />
    </Router>
  );
}

export default App;
