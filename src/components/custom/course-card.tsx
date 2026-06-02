// src/components/custom/course-card.tsx
import React from 'react';
// Corregido: Se usan los alias globales '@/' apuntando a la carpeta ui correcta
import { StatusBadge, CourseStatus } from '@/components/custom/status-badge';
import { ActionButton } from '@/components/custom/action-button';

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  status: CourseStatus;
}

interface CourseCardProps {
  course: Course;
  onViewDetails?: (id: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onViewDetails }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div>
        <div className="relative h-48 w-full bg-gray-200">
          <img 
            src={course.imageUrl} 
            alt={course.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 right-3">
            <StatusBadge status={course.status} />
          </div>
        </div>
        
        <div className="p-5">
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
            {course.category}
          </span>
          <h3 className="text-lg font-bold text-gray-900 mt-1 line-clamp-1">
            {course.title}
          </h3>
          <p className="text-gray-600 text-sm mt-2 line-clamp-2">
            {course.description}
          </p>
        </div>
      </div>

      <div className="p-5 pt-0">
        <ActionButton 
          variant="primary" 
          className="w-full"
          onClick={() => onViewDetails?.(course.id)}
        >
          Ver Detalles
        </ActionButton>
      </div>
    </div>
  );
};