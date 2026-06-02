// src/app/courses/page.tsx
'use client';

import { CourseCard, Course } from '@/components/custom/course-card';

const MOCK_COURSES: Course[] = [
  { id: '1', title: 'Next.js 14 desde Cero', description: 'Aprende App Router, Server Actions y optimización avanzada de aplicaciones web.', category: 'Frontend', imageUrl: 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=500', status: 'active' },
  { id: '2', title: 'Tailwind CSS Avanzado', description: 'Domina layouts complejos, diseño responsivo y personalización de temas con Tailwind.', category: 'UI/UX', imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=500', status: 'in_progress' },
  { id: '3', title: 'Arquitectura de Microservicios', description: 'Diseña e implementa backend escalable utilizando Node.js, Docker y Kubernetes.', category: 'Backend', imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500', status: 'completed' },
  { id: '4', title: 'TypeScript para Profesionales', description: 'Lleva tu JavaScript al siguiente nivel con tipado estático estricto y patrones avanzados.', category: 'Lenguajes', imageUrl: 'https://images.unsplash.com/photo-1516116211223-5c359a36298a?w=500', status: 'active' },
  { id: '5', title: 'Introducción a Inteligencia Artificial', description: 'Conceptos clave de Machine Learning, redes neuronales y consumo de APIs de OpenAI.', category: 'Data Science', imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=500', status: 'in_progress' },
  { id: '6', title: 'Bases de Datos NoSQL con MongoDB', description: 'Modelado de datos flexible, agregaciones y despliegue escalable en la nube.', category: 'Backend', imageUrl: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=500', status: 'completed' },
];

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 text-center sm:text-left">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Catálogo de Cursos Tecnológicos
          </h1>
          <p className="mt-2 text-md text-gray-600">
            TechSolutions - Formación profesional y especializada.
          </p>
        </header>

        {/* Grilla Responsiva de Tailwind */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_COURSES.map((course) => (
            <CourseCard 
              key={course.id} 
              course={course} 
              onViewDetails={(id) => alert(`Redireccionando al detalle del curso: ${id}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}