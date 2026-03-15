# Arquitectura de Componentes — Guía Completa

Este documento explica en detalle la organización de la carpeta `components/`, la separación entre UI y lógica de negocio, y cómo aplicar estos patrones en cualquier proyecto React.

---

## Tabla de Contenido

1. [Vista General](#vista-general)
2. [Anatomía de un Módulo](#anatomía-de-un-módulo)
3. [Capa 1: `cps/` — Componentes Principales](#capa-1-cps--componentes-principales)
4. [Capa 2: `hooks/` — Lógica de Negocio](#capa-2-hooks--lógica-de-negocio)
5. [Capa 3: `subcps/` — Subcomponentes Reutilizables](#capa-3-subcps--subcomponentes-reutilizables)
6. [Capa 4: `type/` — Tipos TypeScript](#capa-4-type--tipos-typescript)
7. [Vistas de Detalle: `cps - [id_param]/`](#vistas-de-detalle-cps---id_param)
8. [Componentes Globales](#componentes-globales)
9. [Componentes UI Base (`ui/`)](#componentes-ui-base-ui)
10. [Regla de Oro: Separación UI / Lógica](#regla-de-oro-separación-ui--lógica)
11. [Convenciones de Nombrado de Archivos](#convenciones-de-nombrado-de-archivos)
12. [Flujo Completo: De la Página al API](#flujo-completo-de-la-página-al-api)
13. [Cómo Agregar un Nuevo Módulo (Paso a Paso)](#cómo-agregar-un-nuevo-módulo-paso-a-paso)

---

## Vista General

La carpeta `components/` se divide en tres niveles:

```
components/
├── components - [NombreModulo]/    ← Módulos de negocio (uno por sección del sistema)
├── components - globales/          ← Componentes, hooks y UI compartida entre módulos
└── ui/                             ← Componentes primitivos (shadcn/ui, Radix)
```

Cada **módulo de negocio** corresponde a una sección del panel de administración:

| Carpeta                                  | Sección del Sistema              |
|------------------------------------------|----------------------------------|
| `components - Auth/`                     | Login y autenticación            |
| `components - Panel-estadistica/`        | Dashboard de estadísticas        |
| `components - configuracion&sistema/`    | Configuración (roles, usuarios, servicios) |
| `components - socios&usuarios/`          | Socios, solicitudes, clientes    |
| `components - servicios&reclamaciones/`  | Servicios, reseñas, reclamaciones |
| `components - pagos&cominisiones/`       | Pagos, comisiones, saldos        |
| `components - ventas&ingresar/`          | Ventas e ingresos                |
| `components - globales/`                 | Compartido entre todos           |

---

## Anatomía de un Módulo

Cada módulo contiene **sub-módulos** (prefijados con `cps -`), y cada sub-módulo sigue esta estructura interna:

```
components - configuracion&sistema/          ← MÓDULO
├── cps - roles/                             ← SUB-MÓDULO: Roles
│   ├── cps/                                 ← Componentes de la vista LISTADO
│   │   ├── section - CantidadRoles.tsx
│   │   ├── section - tablaListaRoles.tsx
│   │   └── dialog - AgregarNuevoRole.tsx
│   ├── cps - [id_role]/                     ← Componentes de la vista DETALLE
│   │   ├── section - Role.tsx
│   │   ├── section - PermisosAtribuciones.tsx
│   │   ├── dialog - EliminarRol.tsx
│   │   └── dialog - panelEstadistico.tsx
│   ├── hooks/                               ← TODA la lógica de negocio
│   │   ├── useSectionTablaListaRoles.tsx
│   │   ├── useListaPermisos.tsx
│   │   └── useListaUsuarios.tsx
│   ├── subcps/                              ← Subcomponentes internos
│   │   └── [id_role]/
│   │       ├── tabs - listaPermisos.tsx
│   │       └── tabs - listaUsuarios.tsx
│   └── type/                                ← Tipos TypeScript (opcional)
│       └── type.ts
├── cps - usuarios-sistema/                  ← SUB-MÓDULO: Usuarios del sistema
│   └── ... (misma estructura)
└── cps -servicios/                          ← SUB-MÓDULO: Servicios
    └── ... (misma estructura)
```

**¿Por qué `cps`?** Es la abreviación de "componentes". Cada `cps -` agrupa los componentes de una sub-funcionalidad específica.

---

## Capa 1: `cps/` — Componentes Principales

La carpeta `cps/` contiene los componentes que se renderizan directamente en la **página de listado** de ese sub-módulo. Son los bloques visuales que componen la vista.

```
cps/
├── section - CantidadRoles.tsx        ← Tarjetas con métricas/contadores
├── section - tablaListaRoles.tsx      ← Tabla principal con datos
└── dialog - AgregarNuevoRole.tsx      ← Modal para crear un nuevo registro
```

**Reglas de `cps/`:**
- Cada archivo es un componente **visual** que se importa directamente desde la página.
- Los `section -` representan secciones visibles de la página (una tabla, un grupo de cards, un formulario).
- Los `dialog -` representan modales que se abren desde la misma vista.
- **NO contienen lógica de negocio.** Consumen un hook que les provee datos y funciones.

**Ejemplo real — La página importa sections de `cps/`:**

```tsx
// pages/configuracion/roles/Page.tsx
import SectionCantidadRoles from "@/components/components - configuracion&sistema/cps - roles/cps/section - CantidadRoles";
import SectiontablaListaRoles from "@/components/components - configuracion&sistema/cps - roles/cps/section - tablaListaRoles";

export default function Page() {
  return (
    <div>
      <SectionCantidadRoles />
      <SectiontablaListaRoles />
    </div>
  );
}
```

La página es solo un **ensamblador** de sections. No tiene lógica, no tiene estado.

---

## Capa 2: `hooks/` — Lógica de Negocio

Esta es la capa más importante para la separación de responsabilidades. **Toda la lógica vive aquí.**

```
hooks/
├── useSectionTablaListaRoles.tsx       ← Lógica para la tabla de roles
├── useSectionPermisosAtributos.tsx     ← Lógica para la sección de permisos
├── useListaPermisos.tsx                ← Lógica para obtener permisos
└── useListaUsuarios.tsx                ← Lógica para obtener usuarios del rol
```

**¿Qué hace un hook?**

Cada hook encapsula:
- Estado local (`useState`)
- Llamadas a la API (`useFetch`)
- Efectos secundarios (`useEffect`)
- Funciones de manejo (crear, editar, eliminar, filtrar, buscar)
- Validaciones de formulario
- Transformación de datos

**¿Qué NO hace un hook?**
- No renderiza JSX
- No importa componentes UI
- No aplica estilos

**Ejemplo real — Hook que alimenta una tabla:**

```tsx
// hooks/useSectionTablaListaRoles.tsx
import { useFetch } from "@/components/components - globales/hooks/useFetch";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

export const useSectionTablaListaRoles = () => {
  const { Fetch } = useFetch();
  const [roles, setRoles] = useState<{ id: number; name: string; users_count: number }[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");

  const handle_get_lista_roles = useCallback(async () => {
    try {
      const response = await Fetch({
        pathname: `admin/users-types?search=${search}`,
        fetch_props: { method: "GET" },
      });
      const data = await response.json();
      if (response.status >= 200 && response.status < 300) {
        setRoles(data);
      } else {
        toast.error("Error al obtener la lista de roles");
      }
    } catch (error) {
      toast.error("Error al obtener la lista de roles");
    } finally {
      setLoading(true);
    }
  }, [search]);

  useEffect(() => {
    handle_get_lista_roles();
  }, [handle_get_lista_roles]);

  return { roles, loading, search, setSearch };
};
```

**Ejemplo real — Section que consume el hook:**

```tsx
// cps/section - tablaListaRoles.tsx
import { useSectionTablaListaRoles } from "../hooks/useSectionTablaListaRoles";
import TablaGlobal from "@/components/components - globales/lib - UI personalizada/TablaGlobal";

export default function SectiontablaListaRoles() {
  // El hook provee TODO: datos, estado de carga, funciones
  const { roles, loading, search, setSearch } = useSectionTablaListaRoles();

  // El componente SOLO renderiza
  return (
    <section className="flex flex-col gap-3 border rounded-lg">
      <h3 className="text-3xl font-semibold">Lista de roles</h3>
      <TablaGlobal loading={loading} DataHead={["Rol", "Cant. usuarios"]} setPaginacion={() => {}}>
        {roles.map((rol, index) => (
          <TableRow key={index}>
            <TableCell>{rol.name}</TableCell>
            <TableCell>{rol.users_count}</TableCell>
          </TableRow>
        ))}
      </TablaGlobal>
    </section>
  );
}
```

**Relación 1:1 entre hook y componente:**

| Hook                                  | Componente que lo consume                    |
|---------------------------------------|----------------------------------------------|
| `useSectionTablaListaRoles`           | `section - tablaListaRoles.tsx`              |
| `useDialogAgregarNuevoUsuarios`       | `Dialog - AgregarNuevoUsuario.tsx`           |
| `usePerfilUsuario`                    | `section - Perfil.tsx`                       |
| `useSectionBandejaServiciosSolicitados` | `section - BandejaServiciosSolicitados.tsx` |
| `useDetallesSolicitudServicio`        | Página de detalle (consume desde la page)    |

---

## Capa 3: `subcps/` — Subcomponentes Reutilizables

Los `subcps/` son componentes más pequeños que se usan **dentro** de los `cps/` o entre sí. No se importan directamente desde las páginas.

```
subcps/
├── dialog - VerEvidencia.tsx                  ← Dialog que se usa dentro de una tabla
├── StatusServiciosSolicitados.tsx              ← Mapeo de estados a badges visuales
├── Tabs - EvidenciasCliente.tsx                ← Contenido de una pestaña
├── Tabs - ProveedorEvidencias.tsx              ← Contenido de otra pestaña
├── StatusCantidadChart.tsx                     ← Gráfico reutilizable
├── FormularioCategoriaServicio.tsx             ← Formulario reutilizable en varios dialogs
├── CardServiciosCount.tsx                      ← Card con contador
└── dialog - Agregar&EditarSocio/              ← Subcarpeta para dialogs complejos
    └── ...
```

**¿Cuándo algo va en `subcps/` en vez de `cps/`?**

| Va en `cps/`                              | Va en `subcps/`                                |
|-------------------------------------------|------------------------------------------------|
| Se importa directamente desde la página   | Se importa desde otro componente de `cps/`     |
| Es una sección completa de la vista       | Es una pieza interna de una sección            |
| Tiene su propio hook dedicado             | Recibe datos por props desde el padre          |
| Ejemplo: `section - ListaSocios.tsx`      | Ejemplo: `Tabs - HistorialServicios.tsx`       |

**Ejemplo real — Un `subcps` que recibe props (no tiene hook propio):**

```tsx
// subcps/FormularioCategoriaServicio.tsx
interface FormularioCategoriaServicioProps {
  formulario: TypeServicio;
  setFormulario: (form: any) => void;
  handle_AddIcons: (e: any) => void;
  inputId: string;
  disabled?: boolean;
}

export default function FormularioCategoriaServicio({
  formulario, setFormulario, handle_AddIcons, inputId, disabled
}: FormularioCategoriaServicioProps) {
  return (
    <section className="space-y-6">
      <input
        type="text"
        disabled={disabled}
        value={formulario.categoria}
        onChange={(e) => setFormulario({ ...formulario, categoria: e.target.value })}
      />
      {/* ... más UI ... */}
    </section>
  );
}
```

El formulario no sabe de dónde vienen los datos ni qué pasa cuando cambian. Solo renderiza y notifica cambios hacia arriba.

**Excepción:** Algunos `subcps/` como `dialog - VerEvidencia.tsx` sí consumen un hook propio porque tienen lógica interna (cargar una imagen por ID). Esto es válido cuando el subcomponente tiene una responsabilidad aislada.

---

## Capa 4: `type/` — Tipos TypeScript

Carpeta opcional para interfaces y tipos compartidos dentro del sub-módulo.

```
type/
└── type.ts    ← Interfaces usadas por hooks y componentes del sub-módulo
```

Se usa cuando múltiples hooks o componentes del mismo sub-módulo necesitan compartir la misma definición de tipos. Si un tipo solo lo usa un hook, se define directamente en el archivo del hook.

---

## Vistas de Detalle: `cps - [id_param]/`

Cuando un sub-módulo tiene una vista de detalle (al hacer clic en un elemento del listado), los componentes de esa vista van en una carpeta separada con el nombre del parámetro dinámico.

```
cps - servicios/
├── cps/                                    ← Vista de LISTADO
│   ├── section - SolicitudesServicios.tsx
│   └── section - BandejaServiciosSolicitados.tsx
└── cps - [id_servicio_solicitud]/          ← Vista de DETALLE
    ├── section - Header.tsx
    ├── section - PersonasInvolucradas.tsx
    ├── section - InformacionBasica.tsx
    ├── section - DetallesCita.tsx
    ├── section - Evaluacion.tsx
    ├── section - Precio.tsx
    ├── section - Cotizaciones.tsx
    ├── section - InformacionAdicional.tsx
    └── section - EvidenciasAdjuntas.tsx
```

**Patrón en la vista de detalle:**

Hay dos formas de pasar datos a las sections de detalle:

**Forma A — El hook se consume en la página y los datos bajan por props:**

```tsx
// Página de detalle
export default function DetalleServicioPage() {
  // Un solo hook carga todos los datos del detalle
  const { loading, detallesSolicitud: servicio } = useDetallesSolicitudServicio();

  return (
    <Card>
      {/* Cada section recibe solo los datos que necesita */}
      <SectionHeader
        status={servicio?.status}
        name_service={servicio?.name_service}
        id={servicio?.id}
      />
      <SectionInformacionBasica
        type_service={servicio?.type_service}
        ratings_avg_stars={servicio?.ratings_avg_stars}
      />
      <SectionDetallesCita
        scheduled_at={servicio?.scheduled_at}
        addressCliente={servicio?.addressCliente}
      />
    </Card>
  );
}
```

En este caso, las sections son **componentes puros** que solo reciben props. No tienen hook propio.

**Forma B — Cada section consume su propio hook:**

```tsx
// section - Perfil.tsx
export default function SectionPerfil() {
  const { Perfil, loading } = usePerfilUsuario();  // Hook propio

  if (!loading) return <SectionSkeletonSubHero />;
  return (
    <section>
      <h4>{Perfil?.name}</h4>
      <p>{Perfil?.email}</p>
    </section>
  );
}
```

**¿Cuándo usar cada forma?**

| Forma A (props desde la página)           | Forma B (hook propio por section)            |
|-------------------------------------------|----------------------------------------------|
| Un solo endpoint devuelve todos los datos | Cada sección necesita su propio endpoint     |
| Las sections son simples y sin estado     | La section tiene lógica interna compleja     |
| Ejemplo: Detalle de servicio              | Ejemplo: Perfil de usuario, Tabla actividad  |

---

## Componentes Globales

La carpeta `components - globales/` contiene todo lo que se comparte entre módulos:

```
components - globales/
├── components/                              ← Layout global del sistema
│   ├── Sidebar - PanelControl.tsx           ← Sidebar de navegación principal
│   └── Header - Global.tsx                  ← Header con breadcrumbs/usuario
│
├── Data/                                    ← Datos estáticos de configuración
│   └── Sidebar - PanelControlData.tsx       ← Array de rutas, títulos e iconos del sidebar
│
├── hooks/                                   ← Hooks compartidos entre módulos
│   ├── useFetch.tsx                         ← Hook centralizado para TODAS las llamadas HTTP
│   ├── useGetCategoriaServicio.tsx           ← Datos de catálogos compartidos
│   ├── useGetTipoServicio.tsx
│   ├── usePerfilShow.tsx
│   └── useTipoUsuario.tsx
│
└── lib - UI personalizada/                  ← Componentes UI custom reutilizables
    ├── TablaGlobal.tsx                      ← Tabla con skeleton loading + paginación
    ├── LayoutHeader.tsx                     ← Layout con título + tabs de navegación
    ├── PaginacionTabla.tsx                  ← Componente de paginación
    ├── InputSearch.tsx                      ← Input de búsqueda estilizado
    ├── SelectFiltro.tsx                     ← Select para filtros
    ├── CardAvatar.tsx                       ← Card con avatar
    ├── Iconos.tsx                           ← Librería de iconos custom del proyecto
    ├── StartRating.tsx                      ← Componente de estrellas de valoración
    ├── ToggleMonkey.tsx                     ← Toggle personalizado
    └── section - SkeletonSubHero.tsx        ← Skeleton para vistas de detalle
```

**`useFetch` — El corazón de las llamadas API:**

Todos los hooks de negocio usan `useFetch()` para comunicarse con el backend. Este hook centraliza:
- La URL base del API
- El token JWT desde `localStorage`
- Headers por defecto (`Content-Type`, `Authorization`)
- Dos métodos: `Fetch` (fetch nativo) y `FetchAxios` (axios)

```tsx
// Cualquier hook de negocio
const { Fetch, FetchAxios } = useFetch();

const response = await Fetch({
  pathname: "admin/users-types",
  fetch_props: { method: "GET" },
});
```

**`lib - UI personalizada/` — Componentes UI del proyecto:**

Estos son componentes visuales reutilizables que NO son de shadcn/ui pero se usan en todo el proyecto. La diferencia con `ui/`:

| `ui/` (shadcn)                        | `lib - UI personalizada/`                    |
|---------------------------------------|----------------------------------------------|
| Componentes primitivos genéricos      | Componentes compuestos del proyecto          |
| Button, Input, Dialog, Table          | TablaGlobal, LayoutHeader, PaginacionTabla   |
| Se instalan con `npx shadcn add`      | Se crean manualmente para el proyecto        |
| No tienen lógica de negocio           | Pueden tener lógica de presentación          |

---

## Componentes UI Base (`ui/`)

```
ui/
├── alert-dialog.tsx    ├── input.tsx          ├── separator.tsx
├── avatar.tsx          ├── label.tsx          ├── sheet.tsx
├── badge.tsx           ├── pagination.tsx     ├── sidebar.tsx
├── breadcrumb.tsx      ├── scroll-area.tsx    ├── skeleton.tsx
├── button.tsx          ├── select.tsx         ├── sonner.tsx
├── card.tsx            ├── spinner.tsx        ├── switch.tsx
├── chart.tsx           ├── table.tsx          ├── tabs.tsx
├── combobox.tsx        ├── textarea.tsx       ├── toggle.tsx
├── dialog.tsx          ├── tooltip.tsx
├── dropdown-menu.tsx   ├── field.tsx
├── input-group.tsx
```

Estos son componentes de **shadcn/ui** (basados en Radix UI). Son los bloques primitivos que se usan en todo el proyecto. No se modifican directamente; si necesitas personalización, creas un componente en `lib - UI personalizada/` que los envuelve.

---

## Regla de Oro: Separación UI / Lógica

```
┌─────────────────────────────────────────────────────────┐
│                    PÁGINA (page.tsx)                     │
│         Solo ensambla sections. Sin estado.              │
└──────────────┬──────────────────────┬───────────────────┘
               │                      │
    ┌──────────▼──────────┐ ┌────────▼─────────────┐
    │  section - Lista    │ │  section - Cantidad   │
    │  (Solo JSX + props) │ │  (Solo JSX + props)   │
    └──────────┬──────────┘ └────────┬─────────────┘
               │                      │
    ┌──────────▼──────────┐ ┌────────▼─────────────┐
    │  useSectionLista    │ │  useSectionCantidad   │
    │  (Estado, API,      │ │  (Estado, API,        │
    │   lógica, handlers) │ │   lógica, handlers)   │
    └──────────┬──────────┘ └────────┬─────────────┘
               │                      │
    ┌──────────▼──────────────────────▼───────────────┐
    │              useFetch (global)                    │
    │     Token, headers, base URL, axios/fetch        │
    └──────────────────────┬──────────────────────────┘
                           │
                    ┌──────▼──────┐
                    │   REST API  │
                    └─────────────┘
```

**Principios:**

1. **La página no tiene estado.** Solo importa sections y las coloca en un layout.
2. **Las sections no tienen lógica.** Consumen un hook y renderizan lo que el hook les da.
3. **Los hooks no renderizan.** Solo manejan estado, API y lógica. Retornan datos y funciones.
4. **Los subcps reciben todo por props.** Son piezas visuales reutilizables sin conocimiento del contexto.
5. **useFetch es el único punto de contacto con el API.** Ningún componente ni hook hace `fetch()` directamente.

---

## Convenciones de Nombrado de Archivos

### Prefijos de componentes

| Prefijo           | Qué representa                    | Ejemplo                                |
|-------------------|-----------------------------------|----------------------------------------|
| `section -`       | Bloque visual de una página       | `section - tablaListaRoles.tsx`        |
| `dialog -`        | Modal/popup                       | `dialog - AgregarNuevoRole.tsx`        |
| `alertdialog -`   | Diálogo de confirmación           | `alertdialog - Confirmar.tsx`          |
| `tabs -`          | Contenido de una pestaña          | `tabs - listaPermisos.tsx`             |
| `Card -`          | Tarjeta informativa               | `Card - Metricaz.tsx`                  |
| `Formulario`      | Formulario reutilizable           | `FormularioCategoriaServicio.tsx`      |
| `Status`          | Mapeo de estados visuales         | `StatusServiciosSolicitados.tsx`       |

### Prefijos de hooks

| Prefijo                | Qué alimenta                      | Ejemplo                                    |
|------------------------|-----------------------------------|--------------------------------------------|
| `useSection[Nombre]`   | Un componente `section -`         | `useSectionTablaListaRoles.tsx`            |
| `useDialog[Nombre]`    | Un componente `dialog -`          | `useDialogAgregarNuevoServicios.tsx`       |
| `use[Entidad]`         | Datos de una entidad              | `usePerfilUsuario.tsx`                     |
| `useGet[Recurso]`      | Catálogo o recurso compartido     | `useGetCategoriaServicio.tsx`              |

### Carpetas

| Formato                          | Significado                                    |
|----------------------------------|------------------------------------------------|
| `components - [Modulo]/`         | Módulo de negocio                              |
| `cps - [submodulo]/`             | Sub-módulo con sus componentes                 |
| `cps - [id_param]/`              | Componentes de vista de detalle                |
| `hooks/`                         | Lógica de negocio del sub-módulo               |
| `subcps/`                        | Subcomponentes internos reutilizables          |
| `type/`                          | Tipos TypeScript compartidos del sub-módulo    |
| `lib - UI personalizada/`        | Componentes UI custom del proyecto             |
| `Data/`                          | Datos estáticos de configuración               |

---

## Flujo Completo: De la Página al API

Ejemplo completo con el módulo de Roles:

```
1. El usuario navega a /configuracion/roles

2. Se renderiza la PÁGINA:
   pages/configuracion/roles/Page.tsx
   └── Importa: SectionCantidadRoles + SectiontablaListaRoles

3. SectiontablaListaRoles se monta:
   components - configuracion&sistema/cps - roles/cps/section - tablaListaRoles.tsx
   └── Llama: useSectionTablaListaRoles()

4. El HOOK se ejecuta:
   components - configuracion&sistema/cps - roles/hooks/useSectionTablaListaRoles.tsx
   └── Llama: useFetch() → Fetch({ pathname: "admin/users-types" })

5. useFetch construye la petición:
   components - globales/hooks/useFetch.tsx
   └── GET https://monkiapp.net/api/admin/users-types
   └── Headers: Authorization: Bearer <token>

6. La respuesta llega al hook → setRoles(data)

7. El componente se re-renderiza con los datos nuevos

8. El usuario hace clic en un rol → navega a /configuracion/roles/3

9. Se renderiza la PÁGINA DE DETALLE:
   pages/configuracion/roles/[id_role]/Page.tsx
   └── Importa: SectionRole + SectionPermisosAtribuciones

10. Cada section consume su hook correspondiente y el ciclo se repite.
```

---

## Cómo Agregar un Nuevo Módulo (Paso a Paso)

Supongamos que necesitas agregar un módulo de **Inventario** con un listado de productos y una vista de detalle.

### Paso 1: Crear la estructura de carpetas

```
components/
└── components - inventario/
    └── cps - productos/
        ├── cps/
        ├── cps - [id_producto]/
        ├── hooks/
        └── subcps/
```

### Paso 2: Crear el hook de lógica

```tsx
// components/components - inventario/cps - productos/hooks/useSectionListaProductos.tsx
import { useFetch } from "@/components/components - globales/hooks/useFetch";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
}

export const useSectionListaProductos = () => {
  const { Fetch } = useFetch();
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const handle_get_productos = useCallback(async () => {
    try {
      const response = await Fetch({
        pathname: `admin/productos?search=${search}`,
        fetch_props: { method: "GET" },
      });
      const data = await response.json();
      if (response.status >= 200 && response.status < 300) {
        setProductos(data);
      } else {
        toast.error("Error al obtener productos");
      }
    } catch {
      toast.error("Error al obtener productos");
    } finally {
      setLoading(true);
    }
  }, [search]);

  useEffect(() => {
    handle_get_productos();
  }, [handle_get_productos]);

  return { productos, loading, search, setSearch };
};
```

### Paso 3: Crear el componente visual (section)

```tsx
// components/components - inventario/cps - productos/cps/section - ListaProductos.tsx
import { useSectionListaProductos } from "../hooks/useSectionListaProductos";
import TablaGlobal from "@/components/components - globales/lib - UI personalizada/TablaGlobal";
import { TableRow, TableCell } from "@/components/ui/table";

export default function SectionListaProductos() {
  const { productos, loading } = useSectionListaProductos();

  return (
    <section className="border rounded-lg">
      <h3 className="text-3xl font-semibold p-5">Productos</h3>
      <TablaGlobal
        loading={loading}
        Datalength={productos.length}
        DataHead={["Nombre", "Precio", "Stock"]}
        setPaginacion={() => {}}
      >
        {productos.map((p) => (
          <TableRow key={p.id}>
            <TableCell>{p.nombre}</TableCell>
            <TableCell>${p.precio}</TableCell>
            <TableCell>{p.stock}</TableCell>
          </TableRow>
        ))}
      </TablaGlobal>
    </section>
  );
}
```

### Paso 4: Crear la página

```tsx
// pages/inventario/Page.tsx
import SectionListaProductos from "@/components/components - inventario/cps - productos/cps/section - ListaProductos";

export default function Page() {
  return (
    <div>
      <SectionListaProductos />
    </div>
  );
}
```

### Paso 5: Agregar la ruta (React Router)

```tsx
// En App.tsx, dentro del layout principal
<Route path="/inventario" element={<InventarioPage />} />
<Route path="/inventario/:id_producto" element={<DetalleProductoPage />} />
```

### Paso 6: Agregar al sidebar

```tsx
// components - globales/Data/Sidebar - PanelControlData.tsx
{
  path: "/inventario",
  titulo: "Inventario",
  icons: Iconos.BoxLine,  // o el icono que corresponda
}
```

---

## Resumen Visual

```
components/
│
├── ui/                          ← Primitivos (shadcn/ui). NO TOCAR.
│
├── components - globales/       ← Compartido entre TODOS los módulos
│   ├── components/              ← Sidebar, Header
│   ├── Data/                    ← Datos estáticos del menú
│   ├── hooks/                   ← useFetch + hooks de catálogos
│   └── lib - UI personalizada/  ← TablaGlobal, LayoutHeader, etc.
│
└── components - [modulo]/       ← UN módulo por sección del sistema
    └── cps - [submodulo]/       ← UN sub-módulo por funcionalidad
        ├── cps/                 ← 🎨 UI del listado (sections + dialogs)
        ├── cps - [id]/          ← 🎨 UI del detalle (sections + dialogs)
        ├── hooks/               ← 🧠 TODA la lógica (estado, API, handlers)
        ├── subcps/              ← 🧩 Piezas internas reutilizables
        └── type/                ← 📝 Tipos TypeScript compartidos
```

**La regla es simple:**
- `cps/` = lo que se **ve**
- `hooks/` = lo que se **piensa**
- `subcps/` = piezas **internas** que se reusan
- `type/` = cómo se **describe** la data
