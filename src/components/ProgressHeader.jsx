import React from 'react';

export default function ProgressHeader({ progress }) {
  const clamped = Math.min(Math.max(progress, 0), 100);

  return (
    <div
      className="progress-shell"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
    >
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${clamped}%` }}
        >
          <span className="progress-glow" />
        </div>
      </div>
    </div>
  );
}
