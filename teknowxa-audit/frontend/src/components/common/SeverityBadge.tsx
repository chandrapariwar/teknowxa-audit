// src/components/common/SeverityBadge.tsx
import React from 'react';
import { Severity } from '../../types';

interface Props {
  severity: Severity;
  className?: string;
}

const SeverityBadge: React.FC<Props> = ({ severity, className = '' }) => {
  const colors: Record<Severity, string> = {
    CRITICAL: 'bg-red-100 text-red-800',
    HIGH: 'bg-orange-100 text-orange-800',
    MEDIUM: 'bg-yellow-100 text-yellow-800',
    LOW: 'bg-green-100 text-green-800',
    INFO: 'bg-blue-100 text-blue-800'
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[severity]} ${className}`}>
      {severity}
    </span>
  );
};

export default SeverityBadge;