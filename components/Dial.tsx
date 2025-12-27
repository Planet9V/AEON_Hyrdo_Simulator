import React, { useState, useRef, useCallback, useEffect } from 'react';

interface DialProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (value: number) => void;
  disabled: boolean;
  precision?: number;
  compact?: boolean;
}

const DIAL_RANGE_DEGREES = 270;
const DIAL_START_DEGREE = 135; // Start at bottom-left

export const Dial: React.FC<DialProps> = ({ label, value, min, max, step, unit, onChange, disabled, precision = 0, compact = false }) => {
  const dialRef = useRef<SVGSVGElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const valueToAngle = useCallback((val: number) => {
    const percentage = (val - min) / (max - min);
    return DIAL_START_DEGREE + percentage * DIAL_RANGE_DEGREES;
  }, [min, max]);

  const angleToValue = useCallback((angle: number) => {
    const normalizedAngle = (angle + 360) % 360;

    let percentage = 0;
    const endAngle = DIAL_START_DEGREE + DIAL_RANGE_DEGREES;
    const wrappedEndAngle = endAngle % 360;

    if (DIAL_START_DEGREE < wrappedEndAngle) { // No wrap-around
        if (normalizedAngle >= DIAL_START_DEGREE && normalizedAngle <= endAngle) {
            percentage = (normalizedAngle - DIAL_START_DEGREE) / DIAL_RANGE_DEGREES;
        } else if (normalizedAngle < DIAL_START_DEGREE) {
            percentage = 0;
        } else {
            percentage = 1;
        }
    } else { // Wraps around 360 degrees
        if (normalizedAngle >= DIAL_START_DEGREE || normalizedAngle <= wrappedEndAngle) {
            if (normalizedAngle >= DIAL_START_DEGREE) {
                percentage = (normalizedAngle - DIAL_START_DEGREE) / DIAL_RANGE_DEGREES;
            } else { // normalizedAngle <= wrappedEndAngle
                percentage = (normalizedAngle + 360 - DIAL_START_DEGREE) / DIAL_RANGE_DEGREES;
            }
        } else { // In the dead zone
            percentage = normalizedAngle > (DIAL_START_DEGREE - 180) ? 0 : 1;
        }
    }

    const rawValue = min + percentage * (max - min);
    const numDecimals = step.toString().split('.')[1]?.length || 0;
    const steppedValue = Math.round(rawValue / step) * step;
    return Math.max(min, Math.min(max, parseFloat(steppedValue.toFixed(numDecimals))));
  }, [min, max, step]);

  // Unified interaction handler for both mouse and touch
  const handleInteraction = useCallback((clientX: number, clientY: number) => {
      if (!dialRef.current) return;

      const rect = dialRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const angle = Math.atan2(clientY - centerY, clientX - centerX) * (180 / Math.PI);

      const newValue = angleToValue(angle);
      onChange(newValue);
  }, [angleToValue, onChange]);

  const handleMouseInteraction = useCallback((e: MouseEvent | React.MouseEvent) => {
    handleInteraction(e.clientX, e.clientY);
  }, [handleInteraction]);

  const handleTouchInteraction = useCallback((e: TouchEvent | React.TouchEvent) => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      handleInteraction(touch.clientX, touch.clientY);
    }
  }, [handleInteraction]);

  useEffect(() => {
    const onMouseMove = (event: MouseEvent) => {
      handleMouseInteraction(event);
    };

    const onMouseUp = () => {
      setIsDragging(false);
    };

    const onTouchMove = (event: TouchEvent) => {
      event.preventDefault(); // Prevent scrolling while dragging
      handleTouchInteraction(event);
    };

    const onTouchEnd = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp, { once: true });
      window.addEventListener('touchmove', onTouchMove, { passive: false });
      window.addEventListener('touchend', onTouchEnd, { once: true });
      window.addEventListener('touchcancel', onTouchEnd, { once: true });
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [isDragging, handleMouseInteraction, handleTouchInteraction]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (disabled) return;
    setIsDragging(true);
    handleMouseInteraction(e);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (disabled) return;
    e.preventDefault(); // Prevent default touch behavior
    setIsDragging(true);
    handleTouchInteraction(e);
  };
  
  const angle = valueToAngle(value);

  const ticks = [];
  for (let i = 0; i <= 10; i++) {
    const tickAngle = DIAL_START_DEGREE + (i / 10) * DIAL_RANGE_DEGREES;
    ticks.push(
      <line
        key={i}
        x1="50"
        y1="10"
        x2="50"
        y2="14"
        stroke={!disabled ? "#6B7280" : "#4B5563"}
        strokeWidth="2"
        transform={`rotate(${tickAngle} 50 50)`}
      />
    );
  }

  const startAngleRad = (DIAL_START_DEGREE * Math.PI) / 180;
  const progressAngle = DIAL_START_DEGREE + ((value - min) / (max - min)) * DIAL_RANGE_DEGREES;
  const progressAngleRad = (progressAngle * Math.PI) / 180;
  
  const largeArcFlag = (progressAngle - DIAL_START_DEGREE) <= 180 ? "0" : "1";
  
  const startX = 50 + 38 * Math.cos(startAngleRad);
  const startY = 50 + 38 * Math.sin(startAngleRad);
  const endX = 50 + 38 * Math.cos(progressAngleRad);
  const endY = 50 + 38 * Math.sin(progressAngleRad);
  
  const pathData = `M ${startX} ${startY} A 38 38 0 ${largeArcFlag} 1 ${endX} ${endY}`;

  const dialSize = compact ? 80 : 120;
  const labelClass = compact
    ? "text-xs font-semibold text-gray-400 uppercase tracking-wider"
    : "text-sm font-semibold text-gray-400 uppercase tracking-wider";
  const valueClass = compact
    ? `font-bold text-base -mt-14 ${disabled ? 'text-gray-500' : 'text-cyan-300'}`
    : `font-bold text-lg -mt-20 ${disabled ? 'text-gray-500' : 'text-cyan-300'}`;

  return (
    <div className="flex flex-col items-center space-y-1 text-center touch-none">
      <label className={labelClass}>{label}</label>
      <svg
        ref={dialRef}
        width={dialSize}
        height={dialSize}
        viewBox="0 0 100 100"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        className={`select-none ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
        style={{ touchAction: 'none' }}
      >
        {/* Background and track */}
        <circle cx="50" cy="50" r="45" fill="#111827" />
        <circle cx="50" cy="50" r="38" fill="none" stroke={!disabled ? "#374151" : "#2a3340"} strokeWidth="8" />
        {ticks}

        {/* Progress Arc */}
        <path d={pathData} fill="none" stroke={!disabled ? "#06B6D4" : "#0891B2"} strokeWidth="8" />


        {/* Knob */}
        <g transform={`rotate(${angle} 50 50)`}>
          <circle cx="50" cy="12" r="6" fill={!disabled ? "#E5E7EB" : "#9CA3AF"} />
        </g>
        <circle cx="50" cy="50" r="28" fill="#1F2937" stroke={!disabled ? "#4B5563" : "#374151"} strokeWidth="1" />
      </svg>
      <div className={valueClass}>
        {value.toFixed(precision)}
      </div>
      <div className={`text-xs text-gray-400 -mt-1`}>{unit}</div>
    </div>
  );
};