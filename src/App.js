import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import DemoPage from './components/DemoPage';
import VisionPage from './components/VisonPage';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');

  const renderPage = () => {
    switch(currentPage) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentPage} />;
      case 'demo':
        return <DemoPage onNavigate={setCurrentPage} />;
      case 'vision':
        return <VisionPage onNavigate={setCurrentPage} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return (  
    <div className="App">
      {renderPage()}
    </div>
  );
}

export default App;