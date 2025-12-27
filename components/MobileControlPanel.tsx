import React from 'react';
import { GeneratorStatus } from '../types';
import { PlayIcon, StopIcon, AlertTriangleIcon } from './icons';

interface MobileControlPanelProps {
  status: GeneratorStatus;
  onStart: () => void;
  onStop: () => void;
  onEmergencyStop: () => void;
  isCommsLossActive: boolean;
}

export const MobileControlPanel: React.FC<MobileControlPanelProps> = ({
  status,
  onStart,
  onStop,
  onEmergencyStop,
  isCommsLossActive
}) => {
  const isRunning = status === GeneratorStatus.RUNNING || status === GeneratorStatus.ALERT;
  const isStoppable = isRunning || status === GeneratorStatus.COMMS_LOSS;
  const isStopped = status === GeneratorStatus.STOPPED;
  const isEmergencyStoppable = status !== GeneratorStatus.STOPPED && status !== GeneratorStatus.EMERGENCY_STOP;

  return (
    <div className="flex items-center justify-between gap-2">
      <button
        onClick={onStart}
        disabled={!isStopped || isCommsLossActive}
        className="flex-1 h-12 font-bold uppercase rounded-md shadow-lg border-b-2 border-green-800 bg-green-600 text-white flex items-center justify-center space-x-2 transition-all duration-150 hover:bg-green-500 disabled:bg-gray-700 disabled:border-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed active:translate-y-0.5 active:border-b-0"
      >
        <PlayIcon className="w-5 h-5" />
        <span className="text-sm">Start</span>
      </button>

      <button
        onClick={onStop}
        disabled={!isStoppable}
        className="flex-1 h-12 font-bold uppercase rounded-md shadow-lg border-b-2 border-yellow-700 bg-yellow-500 text-gray-900 flex items-center justify-center space-x-2 transition-all duration-150 hover:bg-yellow-400 disabled:bg-gray-700 disabled:border-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed active:translate-y-0.5 active:border-b-0"
      >
        <StopIcon className="w-5 h-5" />
        <span className="text-sm">Stop</span>
      </button>

      <button
        onClick={onEmergencyStop}
        disabled={!isEmergencyStoppable}
        className="w-14 h-14 rounded-full bg-red-700 text-white flex flex-col items-center justify-center shadow-xl border-2 border-red-900 hover:bg-red-600 disabled:bg-gray-700 disabled:border-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed transition-all duration-150 active:shadow-inner"
      >
        <AlertTriangleIcon className="w-5 h-5" />
        <span className="font-bold text-[8px] uppercase mt-0.5">E-Stop</span>
      </button>
    </div>
  );
};
