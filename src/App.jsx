import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TaskProvider, useTasks } from './store/taskContext';
import Home from './pages/Home';
import Stats from './pages/Stats';
import Header from './components/Header';
import './styles/global.css';
import { useEffect } from 'react';

const AppContent = () => {
  const { darkMode } = useTasks();

  // Update body class for dark mode styling
  useEffect(() => {
    document.body.className = darkMode ? 'dark' : '';
  }, [darkMode]);

  return (
    <div className="container">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stats" element={<Stats />} />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <TaskProvider>
      <Router>
        <AppContent />
      </Router>
    </TaskProvider>
  );
}

export default App;