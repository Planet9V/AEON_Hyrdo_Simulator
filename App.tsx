import React, { useState } from 'react';
import { useGeneratorSimulation } from './hooks/useGeneratorSimulation';
import { useMobile } from './hooks/useMobile';
import { Header } from './components/Header';
import { AlertBanner } from './components/AlertBanner';
import { SystemCanvas } from './components/SystemCanvas';
import { ControlConsole } from './components/ControlConsole';
import { MobileMetricsPanel } from './components/MobileMetricsPanel';
import { MobileControlPanel } from './components/MobileControlPanel';

type MobileTab = 'visualization' | 'metrics' | 'controls';

const App: React.FC = () => {
  const simulation = useGeneratorSimulation();
  const { isMobile } = useMobile();
  const [activeTab, setActiveTab] = useState<MobileTab>('visualization');
  const [controlsMinimized, setControlsMinimized] = useState(false);

  // Mobile Layout
  if (isMobile) {
    return (
      <div className="h-screen bg-gray-900 text-gray-200 font-mono flex flex-col overflow-hidden">
        {/* Compact Header for Mobile */}
        <div className="flex-shrink-0 px-3 py-2 border-b border-gray-700">
          <Header status={simulation.status} compact />
        </div>

        {/* Alert Banner */}
        <AlertBanner status={simulation.status} onAcknowledge={simulation.acknowledgeAlert} compact />

        {/* Main Content Area */}
        <main className="flex-grow overflow-hidden relative">
          {/* 3D Visualization Tab */}
          <div className={`absolute inset-0 transition-transform duration-300 ${
            activeTab === 'visualization' ? 'translate-x-0' : activeTab === 'metrics' ? '-translate-x-full' : 'translate-x-full'
          }`}>
            <div className="w-full h-full bg-gray-800/50">
              <SystemCanvas
                status={simulation.status}
                metrics={simulation.metrics}
                settings={simulation.settings}
                isCommsLossActive={simulation.isCommsLossActive}
                compact
              />
            </div>

            {/* Floating controls toggle */}
            {!controlsMinimized && (
              <div className="absolute bottom-4 left-4 right-4 bg-gray-800/90 backdrop-blur-sm rounded-lg p-3 border border-gray-700">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-gray-400 uppercase">Quick Controls</span>
                  <button
                    onClick={() => setControlsMinimized(true)}
                    className="text-gray-400 hover:text-white text-xs"
                  >
                    Minimize
                  </button>
                </div>
                <MobileControlPanel
                  status={simulation.status}
                  onStart={simulation.start}
                  onStop={simulation.stop}
                  onEmergencyStop={simulation.emergencyStop}
                  isCommsLossActive={simulation.isCommsLossActive}
                />
              </div>
            )}

            {controlsMinimized && (
              <button
                onClick={() => setControlsMinimized(false)}
                className="absolute bottom-4 left-4 bg-gray-800/90 backdrop-blur-sm rounded-full p-3 border border-gray-700 text-cyan-400"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M12 1v6m0 6v10M4.22 4.22l4.24 4.24m7.08 7.08l4.24 4.24M1 12h6m6 0h10M4.22 19.78l4.24-4.24m7.08-7.08l4.24-4.24"/>
                </svg>
              </button>
            )}
          </div>

          {/* Metrics Tab */}
          <div className={`absolute inset-0 transition-transform duration-300 overflow-y-auto ${
            activeTab === 'metrics' ? 'translate-x-0' : activeTab === 'visualization' ? 'translate-x-full' : '-translate-x-full'
          }`}>
            <MobileMetricsPanel
              metrics={simulation.metrics}
              settings={simulation.settings}
              status={simulation.status}
            />
          </div>

          {/* Controls Tab */}
          <div className={`absolute inset-0 transition-transform duration-300 overflow-y-auto ${
            activeTab === 'controls' ? 'translate-x-0' : 'translate-x-full'
          }`}>
            <ControlConsole {...simulation} compact />
          </div>
        </main>

        {/* Bottom Navigation Bar */}
        <nav className="flex-shrink-0 bg-gray-800 border-t border-gray-700 safe-area-inset-bottom">
          <div className="flex">
            <MobileNavButton
              active={activeTab === 'visualization'}
              onClick={() => setActiveTab('visualization')}
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                  <line x1="8" y1="21" x2="16" y2="21"/>
                  <line x1="12" y1="17" x2="12" y2="21"/>
                </svg>
              }
              label="3D View"
            />
            <MobileNavButton
              active={activeTab === 'metrics'}
              onClick={() => setActiveTab('metrics')}
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
              }
              label="Stats"
            />
            <MobileNavButton
              active={activeTab === 'controls'}
              onClick={() => setActiveTab('controls')}
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                </svg>
              }
              label="Controls"
            />
          </div>
        </nav>
      </div>
    );
  }

  // Desktop Layout
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-mono flex flex-col p-4 space-y-4 h-screen">
      <Header status={simulation.status} />
      <AlertBanner status={simulation.status} onAcknowledge={simulation.acknowledgeAlert} />

      <main className="flex-grow flex flex-col gap-4 overflow-hidden">
        {/* Top Part: System Visualization */}
        <div className="flex-grow bg-gray-800/50 rounded-lg shadow-lg border border-gray-700 relative">
          <SystemCanvas
            status={simulation.status}
            metrics={simulation.metrics}
            settings={simulation.settings}
            isCommsLossActive={simulation.isCommsLossActive}
          />
        </div>

        {/* Bottom Part: Control Console */}
        <div className="flex-shrink-0 h-[45%]">
           <ControlConsole {...simulation} />
        </div>
      </main>
    </div>
  );
};

// Mobile Navigation Button Component
interface MobileNavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const MobileNavButton: React.FC<MobileNavButtonProps> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`flex-1 flex flex-col items-center justify-center py-2 transition-colors ${
      active ? 'text-cyan-400 bg-gray-700/50' : 'text-gray-400 hover:text-gray-200'
    }`}
  >
    {icon}
    <span className="text-xs mt-1">{label}</span>
  </button>
);

export default App;