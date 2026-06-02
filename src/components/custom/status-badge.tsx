// src/components/ui/status-badge.tsx
import React from 'react';

export type CourseStatus = 'active' | 'in_progress' | 'completed';

interface StatusBadgeProps {
  status: CourseStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config = {
    active: { text: 'Activo', styles: 'bg-green-100 text-green-800 border-green-200' },
    in_progress: { text: 'En Progreso', styles: 'bg-amber-100 text-amber-800 border-amber-200' },
    completed: { text: 'Finalizado', styles: 'bg-blue-100 text-blue-800 border-blue-200' },
  };

  const { text, styles } = config[status] || config.active;

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles}`}>
      {text}
    </span>
  );
};