
import React, { useState } from 'react';
import { ControlPanel } from './ControlPanel';
import { FaultPanel } from './FaultPanel';
import { LogPanel } from './LogPanel';
import { useGeneratorSimulation } from '../hooks/useGeneratorSimulation';

type Tab = 'controls' | 'scenarios' | 'logs';

interface ControlConsoleProps extends ReturnType<typeof useGeneratorSimulation> {
  compact?: boolean;
}

export const ControlConsole: React.FC<ControlConsoleProps> = ({ compact = false, ...simulation }) => {
  const [activeTab, setActiveTab] = useState<Tab>('controls');

  // Compact mobile tab button
  const TabButton: React.FC<{ tabName: Tab; label: string; shortLabel?: string }> = ({ tabName, label, shortLabel }) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`${compact ? 'flex-1 px-2 py-1.5 text-xs' : 'px-4 py-2 text-sm'} font-bold rounded-t-lg transition-colors ${
        activeTab === tabName
          ? 'bg-gray-700 text-cyan-400'
          : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
      }`}
    >
      {compact ? (shortLabel || label) : label}
    </button>
  );

  return (
    <div className={`console-panel flex flex-col h-full ${compact ? 'bg-gray-800/50' : ''}`}>
      <div className={`flex-shrink-0 flex ${compact ? 'px-2 pt-2' : ''} space-x-1 border-b-2 border-gray-700`}>
        <TabButton tabName="controls" label="Main Controls" shortLabel="Controls" />
        <TabButton tabName="scenarios" label="Scenario Injection" shortLabel="Scenarios" />
        <TabButton tabName="logs" label="System Log" shortLabel="Logs" />
      </div>
      <div className="flex-grow overflow-y-auto">
        {activeTab === 'controls' && (
          <ControlPanel
            status={simulation.status}
            settings={simulation.settings}
            onStart={simulation.start}
            onStop={simulation.stop}
            onEmergencyStop={simulation.emergencyStop}
            onSettingChange={simulation.updateSetting}
            isCommsLossActive={simulation.isCommsLossActive}
            compact={compact}
          />
        )}
        {activeTab === 'scenarios' && (
           <FaultPanel
            status={simulation.status}
            faults={simulation.faults}
            actions={simulation.actions}
            isCommsLossActive={simulation.isCommsLossActive}
            compact={compact}
          />
        )}
        {activeTab === 'logs' && <LogPanel logs={simulation.logs} compact={compact} />}
      </div>
    </div>
  );
};
