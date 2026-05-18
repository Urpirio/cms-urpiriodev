"use client"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function Servicios() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Gestión de Servicios</h1>
      <Card className="mb-8">
        <CardHeader><CardTitle>Nuevo Servicio</CardTitle></CardHeader>
        <CardContent>
          <form className="flex flex-col gap-4">
            <Input placeholder="Nombre del servicio" />
            <Input placeholder="Descripción" />
            <Button type="button">Guardar Servicio</Button>
          </form>
        </CardContent>
      </Card>
      
      <h2 className="text-xl font-semibold mb-4">Lista de Servicios</h2>
      <div className="grid gap-4">
        <Card>
          <CardContent className="p-4 flex justify-between items-center">
            <div>
              <h3 className="font-medium">Desarrollo Web</h3>
              <p className="text-sm text-gray-500">Sitios corporativos y e-commerce</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Editar</Button>
              <Button variant="destructive" size="sm">Eliminar</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
