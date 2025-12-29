import React from 'react';

interface ProgressBarProps {
  progress: number;
  showLabel?: boolean;
  height?: 'sm' | 'md' | 'lg';
  size?: 'sm' | 'md' | 'lg'; // Alias for height
}

export function ProgressBar({ progress, showLabel = true, height = 'md', size }: ProgressBarProps) {
  // Use size if provided, otherwise fall back to height
  const actualSize = size || height;
  const heightClass = actualSize === 'sm' ? 'h-2' : actualSize === 'lg' ? 'h-6' : 'h-4';
  
  return (
    <div className="w-full">
      <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${heightClass}`}>
        <div
          className="h-full bg-blue-600 transition-all duration-300 flex items-center justify-center"
          style={{ width: `${progress}%` }}
        >
          {showLabel && actualSize === 'lg' && (
            <span className="text-white text-xs">{progress}%</span>
          )}
        </div>
      </div>
      {showLabel && actualSize !== 'lg' && (
        <span className="text-sm text-gray-600 mt-1 block">{progress}%</span>
      )}
    </div>
  );
}