
import React from 'react';
import { GeneratorStatus } from '../types';
import { AlertTriangleIcon, RefreshCwIcon, WifiOffIcon, WindIcon } from './icons';

interface FaultPanelProps {
  status: GeneratorStatus;
  isCommsLossActive: boolean;
  faults: {
    isGridFaultActive: boolean;
    isTrashRackClogged: boolean;
  };
  actions: {
    triggerGridFault: () => void;
    toggleTrashRackClogging: () => void;
    toggleCommsLoss: () => void;
    resetFaults: () => void;
  };
  compact?: boolean;
}

export const FaultPanel: React.FC<FaultPanelProps> = ({ status, faults, actions, isCommsLossActive, compact = false }) => {
  const isRunning = status === GeneratorStatus.RUNNING || status === GeneratorStatus.ALERT;
  const isAnyFaultActive = faults.isGridFaultActive || faults.isTrashRackClogged || isCommsLossActive;

  const iconSize = compact ? 'w-5 h-5' : 'w-8 h-8';
  const buttonHeight = compact ? 'h-16' : 'h-24';
  const textSize = compact ? 'text-xs' : 'text-sm';
  const headerSize = compact ? 'text-sm' : 'text-lg';

  return (
    <div className={`flex flex-col h-full ${compact ? 'space-y-2 p-3' : 'space-y-4'}`}>
      <h3 className={`${headerSize} font-bold text-center text-gray-300 border-b-2 border-gray-700 pb-2`}>
        {compact ? 'Scenarios' : 'Scenario Injection'}
      </h3>
      <div className={`grid ${compact ? 'grid-cols-2 gap-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'} flex-grow items-center`}>
        <button
          onClick={actions.triggerGridFault}
          disabled={!isRunning}
          className={`flex flex-col items-center justify-center space-y-1 ${buttonHeight} px-2 py-2 bg-purple-600 text-white font-semibold rounded-md hover:bg-purple-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors`}
        >
          <AlertTriangleIcon className={iconSize} />
          <span className={`text-center ${textSize}`}>Grid Fault</span>
        </button>
        <button
          onClick={actions.toggleTrashRackClogging}
          disabled={!isRunning}
          className={`flex flex-col items-center justify-center space-y-1 ${buttonHeight} px-2 py-2 text-white font-semibold rounded-md transition-colors ${
            faults.isTrashRackClogged
              ? 'bg-orange-700 hover:bg-orange-600'
              : 'bg-orange-600 hover:bg-orange-500'
          } disabled:bg-gray-600 disabled:cursor-not-allowed`}
        >
          <WindIcon className={iconSize} />
          <span className={`text-center ${textSize}`}>
            {faults.isTrashRackClogged ? 'Clear Rack' : 'Clog Rack'}
          </span>
        </button>
        <button
          onClick={actions.toggleCommsLoss}
          disabled={!isRunning && !isCommsLossActive}
          className={`flex flex-col items-center justify-center space-y-1 ${buttonHeight} px-2 py-2 text-white font-semibold rounded-md transition-colors ${
            isCommsLossActive
              ? 'bg-indigo-700 hover:bg-indigo-600'
              : 'bg-indigo-600 hover:bg-indigo-500'
          } disabled:bg-gray-600 disabled:cursor-not-allowed`}
        >
          <WifiOffIcon className={iconSize} />
          <span className={`text-center ${textSize}`}>
            {isCommsLossActive ? 'Restore' : 'Cut SCADA'}
          </span>
        </button>
         <button
          onClick={actions.resetFaults}
          disabled={!isAnyFaultActive}
          className={`flex flex-col items-center justify-center space-y-1 ${buttonHeight} px-2 py-2 bg-gray-500 text-white font-semibold rounded-md hover:bg-gray-400 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors`}
        >
          <RefreshCwIcon className={iconSize} />
          <span className={`text-center ${textSize}`}>Reset All</span>
        </button>
      </div>
    </div>
  );
};
