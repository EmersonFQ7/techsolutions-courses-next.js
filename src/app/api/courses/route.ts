// src/app/api/courses/route.ts
import { NextResponse } from 'next/server';

// Estructura solicitada para el curso
interface CoursePayload {
  id: number;
  nombre: string;
  categoria: string;
  duracion: number;
}

// Simulamos una base de datos en memoria con datos iniciales
const coursesDatabase: CoursePayload[] = [
  {
    id: 1,
    nombre: "React Avanzado",
    categoria: "Frontend",
    duracion: 40
  },
  {
    id: 2,
    nombre: "Next.js y TypeScript",
    categoria: "Frontend",
    duracion: 30
  },
  {
    id: 3,
    nombre: "Node.js con Express",
    categoria: "Backend",
    duracion: 45
  }
];

/**
 * GET /api/courses
 * Listar todos los cursos
 */
export async function GET() {
  return NextResponse.json(coursesDatabase, { status: 200 });
}

/**
 * POST /api/courses
 * Registrar un nuevo curso
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validación básica de los campos requeridos según la estructura dada
    if (!body.nombre || !body.categoria || !body.duracion) {
      return NextResponse.json(
        { error: "Faltan campos requeridos: nombre, categoria o duracion" },
        { status: 400 }
      );
    }

    // Generamos un ID incremental basado en el último elemento (o 1 si está vacío)
    const newId = coursesDatabase.length > 0 
      ? Math.max(...coursesDatabase.map(c => c.id)) + 1 
      : 1;

    // Construimos el nuevo curso respetando el formato solicitado
    const newCourse: CoursePayload = {
      id: newId,
      nombre: body.nombre,
      categoria: body.categoria,
      duracion: Number(body.duracion),
    };

    // Guardamos en nuestro arreglo simulado
    coursesDatabase.push(newCourse);

    // Retornamos el curso creado con el estatus 201 (Created)
    return NextResponse.json(
      { message: "Curso registrado con éxito", course: newCourse }, 
      { status: 201 }
    );

  } catch (error) {
    return NextResponse.json(
      { error: "Ocurrió un error al procesar la petición o el JSON es inválido." },
      { status: 500 }
    );
  }
}