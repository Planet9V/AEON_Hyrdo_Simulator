import React from 'react';
import { GeneratorMetrics, GeneratorSettings, GeneratorStatus } from '../types';
import { STATUS_STYLES, GENERATOR_PARAMS, OPERATIONAL_LIMITS } from '../constants';
import {
  ZapIcon, ThermometerIcon, ZapOffIcon, WavesIcon, GaugeIcon,
  ActivityIcon, ExcitationIcon, RpmIcon, PhaseIcon, DropletIcon
} from './icons';

interface MobileMetricsPanelProps {
  metrics: GeneratorMetrics;
  settings: GeneratorSettings;
  status: GeneratorStatus;
}

interface MetricRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
  valueColor?: string;
}

const MetricRow: React.FC<MetricRowProps> = ({ icon, label, value, unit, valueColor = 'text-cyan-400' }) => (
  <div className="flex items-center justify-between py-2 border-b border-gray-700/50">
    <div className="flex items-center space-x-2 text-gray-400">
      {icon}
      <span className="text-xs font-medium">{label}</span>
    </div>
    <div className={`font-bold ${valueColor}`}>
      {value}
      <span className="text-xs text-gray-400 ml-1">{unit}</span>
    </div>
  </div>
);

interface MetricGroupProps {
  title: string;
  children: React.ReactNode;
}

const MetricGroup: React.FC<MetricGroupProps> = ({ title, children }) => (
  <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{title}</h3>
    {children}
  </div>
);

export const MobileMetricsPanel: React.FC<MobileMetricsPanelProps> = ({ metrics, settings, status }) => {
  const isRunning = status === GeneratorStatus.RUNNING || status === GeneratorStatus.ALERT;

  const getTempColor = (temp: number) => {
    if (!isRunning) return 'text-gray-400';
    if (temp > OPERATIONAL_LIMITS.temperature) return 'text-red-500';
    if (temp > OPERATIONAL_LIMITS.temperature * 0.9) return 'text-yellow-400';
    return 'text-cyan-400';
  };

  const getVibrationColor = (vibration: number) => {
    if (!isRunning) return 'text-gray-400';
    if (vibration > OPERATIONAL_LIMITS.vibration) return 'text-red-500';
    if (vibration > OPERATIONAL_LIMITS.vibration * 0.9) return 'text-yellow-400';
    return 'text-cyan-400';
  };

  const getRocfColor = (rocf: number) => {
    if (!isRunning && status !== GeneratorStatus.GRID_UNSTABLE) return 'text-gray-400';
    if (rocf < OPERATIONAL_LIMITS.rocf) return 'text-red-500';
    if (rocf < OPERATIONAL_LIMITS.rocf * 0.75) return 'text-yellow-400';
    return 'text-cyan-400';
  };

  const baseColor = isRunning ? 'text-cyan-400' : 'text-gray-400';
  const powerColor = isRunning ? 'text-green-400' : 'text-gray-400';

  return (
    <div className="p-3 space-y-3">
      {/* Power Output - Featured */}
      <div className="bg-gradient-to-r from-green-900/30 to-gray-800/50 rounded-lg p-4 border border-green-700/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ZapIcon className="w-6 h-6 text-green-400" />
            <span className="text-sm font-bold text-gray-300">Power Output</span>
          </div>
          <div className={`text-2xl font-bold ${powerColor}`}>
            {metrics.power.toFixed(1)}
            <span className="text-sm text-gray-400 ml-1">{GENERATOR_PARAMS.power.unit}</span>
          </div>
        </div>
      </div>

      {/* Grid Metrics */}
      <MetricGroup title="Grid Parameters">
        <MetricRow
          icon={<ZapOffIcon className="w-4 h-4" />}
          label="Voltage"
          value={metrics.voltage.toFixed(2)}
          unit={GENERATOR_PARAMS.voltage.unit}
          valueColor={baseColor}
        />
        <MetricRow
          icon={<WavesIcon className="w-4 h-4" />}
          label="Frequency"
          value={metrics.frequency.toFixed(2)}
          unit={GENERATOR_PARAMS.frequency.unit}
          valueColor={baseColor}
        />
        <MetricRow
          icon={<PhaseIcon className="w-4 h-4" />}
          label="Power Factor"
          value={metrics.powerFactor.toFixed(2)}
          unit="PF"
          valueColor={baseColor}
        />
        <MetricRow
          icon={<ActivityIcon className="w-4 h-4" />}
          label="RoCoF"
          value={metrics.rocf.toFixed(2)}
          unit="Hz/s"
          valueColor={getRocfColor(metrics.rocf)}
        />
      </MetricGroup>

      {/* Turbine Metrics */}
      <MetricGroup title="Turbine">
        <MetricRow
          icon={<RpmIcon className="w-4 h-4" />}
          label="Speed"
          value={metrics.speed.toFixed(0)}
          unit="RPM"
          valueColor={baseColor}
        />
        <MetricRow
          icon={<GaugeIcon className="w-4 h-4" />}
          label="Vibration"
          value={metrics.vibration.toFixed(2)}
          unit="mm/s"
          valueColor={getVibrationColor(metrics.vibration)}
        />
        <MetricRow
          icon={<DropletIcon className="w-4 h-4" />}
          label="Flow Rate"
          value={metrics.flowRate.toFixed(1)}
          unit="m³/s"
          valueColor={baseColor}
        />
      </MetricGroup>

      {/* Generator Metrics */}
      <MetricGroup title="Generator">
        <MetricRow
          icon={<ThermometerIcon className="w-4 h-4" />}
          label="Stator Temp"
          value={metrics.temperature.toFixed(1)}
          unit="°C"
          valueColor={getTempColor(metrics.temperature)}
        />
        <MetricRow
          icon={<ExcitationIcon className="w-4 h-4" />}
          label="Excitation"
          value={metrics.excitationCurrent.toFixed(1)}
          unit="A"
          valueColor={baseColor}
        />
      </MetricGroup>

      {/* Current Settings */}
      <MetricGroup title="Control Settings">
        <MetricRow
          icon={<DropletIcon className="w-4 h-4" />}
          label="Water Head"
          value={settings.waterHead.toFixed(0)}
          unit="m"
          valueColor="text-blue-400"
        />
        <MetricRow
          icon={<div className="w-4 h-4 bg-gray-400 rounded-sm" />}
          label="Intake Gate"
          value={settings.intakeGatePosition.toFixed(0)}
          unit="%"
          valueColor="text-blue-400"
        />
        <MetricRow
          icon={<div className="w-4 h-4 bg-gray-400 rounded-sm" />}
          label="Guide Vanes"
          value={settings.guideVanePosition.toFixed(0)}
          unit="%"
          valueColor="text-blue-400"
        />
        <MetricRow
          icon={<ZapIcon className="w-4 h-4" />}
          label="Target Voltage"
          value={settings.targetVoltage.toFixed(1)}
          unit="kV"
          valueColor="text-blue-400"
        />
      </MetricGroup>
    </div>
  );
};
