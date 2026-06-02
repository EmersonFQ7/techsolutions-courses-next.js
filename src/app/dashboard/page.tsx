// src/app/dashboard/page.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Datos agregados del negocio
const stats = {
  total: 24,
  active: 10,
  inProgress: 8,
  completed: 6
};

export default function DashboardPage() {
  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8 bg-background min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard de Gestión</h1>
          <p className="text-muted-foreground">Métricas globales de control de TechSolutions.</p>
        </div>
        <Button size="sm">Exportar Reporte</Button>
      </div>

      {/* Grid de Métricas usando shadcn/ui Card */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-blue-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Cursos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">Registrados en la plataforma</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cursos Activos</CardTitle>
            <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-100">Disponibles</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.active}</div>
            <p className="text-xs text-muted-foreground">Con inscripciones abiertas</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">En Progreso</CardTitle>
            <Badge variant="secondary" className="bg-amber-100 text-amber-800 hover:bg-amber-100">En dictado</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.inProgress}</div>
            <p className="text-xs text-muted-foreground">Clases activas esta semana</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Finalizados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.completed}</div>
            <p className="text-xs text-muted-foreground">Histórico terminado</p>
          </CardContent>
        </Card>
      </div>

      {/* Sección con Tabs de shadcn/ui */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Vista General</TabsTrigger>
          <TabsTrigger value="active">Activos ({stats.active})</TabsTrigger>
          <TabsTrigger value="completed">Finalizados ({stats.completed})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Actividad Reciente</CardTitle>
              <CardDescription>Resumen del estado y flujo de los programas de entrenamiento.</CardDescription>
            </CardHeader>
            <CardContent className="h-32 flex items-center justify-center text-muted-foreground text-sm border-dashed border-2 rounded-lg m-4 mt-0">
              [Gráfico de rendimiento o tabla detallada simulada]
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="active">
          <Card>
            <CardHeader>
              <CardTitle>Cursos Disponibles Activos</CardTitle>
              <CardDescription>Cursos con alta demanda listos para asignación de tutores.</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Despliegue exclusivo de métricas e identidades de los {stats.active} cursos en producción.
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="completed">
          <Card>
            <CardHeader>
              <CardTitle>Historial de Cierre</CardTitle>
              <CardDescription>Cursos culminados con emisión de certificados.</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Total de egresados procesados correctamente en los últimos {stats.completed} cursos.
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}