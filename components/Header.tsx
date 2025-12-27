
import React from 'react';
import { GeneratorStatus } from '../types';
import { STATUS_STYLES } from '../constants';
import { PowerIcon } from './icons';

interface HeaderProps {
  status: GeneratorStatus;
  compact?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ status, compact = false }) => {
  const style = STATUS_STYLES[status];

  if (compact) {
    return (
      <header className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <PowerIcon className="w-5 h-5 text-cyan-400" />
          <h1 className="text-sm font-bold text-cyan-400">
            Hydro Simulator
          </h1>
        </div>
        <span
          className={`px-2 py-0.5 text-xs font-bold rounded-full ${style.bg} ${style.text} ring-1 ${style.ring}`}
        >
          {status}
        </span>
      </header>
    );
  }

  return (
    <header className="flex flex-col sm:flex-row justify-between items-center p-4 bg-gray-800/50 rounded-lg shadow-lg border border-gray-700">
      <div className="flex items-center space-x-3 mb-2 sm:mb-0">
        <PowerIcon className="w-8 h-8 text-cyan-400" />
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-cyan-400">
          Hydroelectric Generator Simulator
        </h1>
      </div>
      <div className="flex items-center space-x-2">
        <span className="text-sm text-gray-400">STATUS:</span>
        <span
          className={`px-3 py-1 text-sm font-bold rounded-full ${style.bg} ${style.text} ring-2 ${style.ring} transition-all duration-300`}
        >
          {status}
        </span>
      </div>
    </header>
  );
};
