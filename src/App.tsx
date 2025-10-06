import { useState, useEffect } from 'react';
import Clock from './components/Clock';
import BackgroundEffects from './components/BackgroundEffects';
import SoundToggle from './components/SoundToggle';

function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [showGrid, setShowGrid] = useState<boolean>(true);

  useEffect(() => {
    // Apply dark/light mode classes to document
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      document.body.classList.add('dark');
      document.body.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      document.body.classList.remove('dark');
      document.body.classList.add('light');
    }
  }, [isDarkMode]);

  return (
    <div className={`min-h-screen relative overflow-hidden transition-all duration-500 ${
      isDarkMode 
        ? 'bg-black text-white' 
        : 'bg-gray-100 text-gray-900'
    }`}>
      
      {/* Advanced Background Effects */}
      <BackgroundEffects isDarkMode={isDarkMode} showGrid={showGrid} />

      {/* Header */}
      <header className="relative z-10 p-4 md:p-6">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold font-cyber cyber-text">
            CYBORG CLOCK SIS
          </h1>
          
          {/* Control Panel */}
          <div className="flex items-center space-x-2 md:space-x-4">
            {/* Grid Toggle */}
            <button
              onClick={() => setShowGrid(!showGrid)}
              className="neon-button rounded-md text-xs md:text-sm font-mono"
              title="Toggle Grid"
            >
              GRID
            </button>

            {/* Sound Toggle */}
            <SoundToggle />

            {/* Dark/Light Mode Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="neon-button rounded-md text-xs md:text-sm font-mono"
              title="Toggle Theme"
            >
              {isDarkMode ? 'LIGHT' : 'DARK'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Clock Container */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8 md:py-16">
        <div className="w-full max-w-4xl">
          {/* Decorative Frame */}
          <div className="cyber-border rounded-2xl p-8 md:p-12 lg:p-16 mx-auto">
            <Clock />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative p-4 md:p-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center items-center space-x-4 text-cyber-blue/60 text-sm md:text-base font-mono">
            <span className="animate-flicker">●</span>
            <span>SYSTEM OPERATIONAL</span>
            <span className="animate-flicker">●</span>
          </div>
          
          {/* System Info */}
          <div className="mt-4 text-xs md:text-sm text-cyber-blue/40 font-mono">
            <div className="flex justify-center items-center space-x-6">
              <span>CPU: 98.7%</span>
              <span>MEM: 2.1GB</span>
              <span>NET: 1.2Gb/s</span>
              <span>TEMP: 42°C</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyber-blue rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
