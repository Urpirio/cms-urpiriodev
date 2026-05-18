"use client"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function Perfil() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Perfil Público</h1>
      <Card className="max-w-xl">
        <CardHeader><CardTitle>Editar Bio y Enlaces</CardTitle></CardHeader>
        <CardContent>
          <form className="flex flex-col gap-4">
            <Input placeholder="Nombre" defaultValue="Urpirio Junior" />
            <Input placeholder="Profesión" defaultValue="Full Stack Developer" />
            <Input placeholder="Bio breve" defaultValue="Apasionado por la tecnología..." />
            <Input placeholder="URL de GitHub" />
            <Input placeholder="URL de LinkedIn" />
            <Button type="button">Actualizar Perfil</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
