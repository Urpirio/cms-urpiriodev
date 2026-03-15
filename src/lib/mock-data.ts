import type { Cliente, SolicitudCliente, DashboardData } from '@/types'

export const MOCK_USER = {
  id: 'mock-user-1',
  email: 'admin@urpirio.dev',
  name: 'Urpirio Dev',
}

const solicitudes: SolicitudCliente[] = [
  { client_id: 'c1', service_category: 'web', servicie: 'Landing Page', title_proyect: 'Sitio corporativo', description_proyect: 'Necesito un sitio web moderno para mi empresa de consultoría.' },
  { client_id: 'c2', service_category: 'mobile', servicie: 'App iOS/Android', title_proyect: 'App de delivery', description_proyect: 'Aplicación móvil para gestión de pedidos y entregas en tiempo real.' },
  { client_id: 'c3', service_category: 'web', servicie: 'E-commerce', title_proyect: 'Tienda online', description_proyect: 'Plataforma de ventas con pasarela de pago y gestión de inventario.' },
  { client_id: 'c4', service_category: 'design', servicie: 'UI/UX Design', title_proyect: 'Rediseño de app', description_proyect: 'Rediseño completo de la interfaz de usuario de nuestra aplicación existente.' },
  { client_id: 'c5', service_category: 'mobile', servicie: 'App Android', title_proyect: 'App de fitness', description_proyect: 'Aplicación de seguimiento de rutinas de ejercicio y nutrición.' },
  { client_id: 'c6', service_category: 'web', servicie: 'Dashboard', title_proyect: 'Panel de analytics', description_proyect: 'Dashboard para visualización de métricas de negocio en tiempo real.' },
  { client_id: 'c7', service_category: 'web', servicie: 'Blog', title_proyect: 'Blog corporativo', description_proyect: 'Blog con CMS personalizado para publicación de contenido.' },
  { client_id: 'c8', service_category: 'design', servicie: 'Branding', title_proyect: 'Identidad visual', description_proyect: 'Creación de identidad visual completa: logo, paleta, tipografía.' },
]

export const MOCK_CLIENTES: (Cliente & { solicitud?: SolicitudCliente })[] = [
  { client_id: 'c1', first_name: 'Carlos', last_name: 'Mendoza', email: 'carlos.mendoza@empresa.com', status_cliente: true, solicitud: solicitudes[0] },
  { client_id: 'c2', first_name: 'Ana', last_name: 'García', email: 'ana.garcia@startup.io', status_cliente: true, solicitud: solicitudes[1] },
  { client_id: 'c3', first_name: 'Luis', last_name: 'Torres', email: 'ltorres@tienda.pe', status_cliente: false, solicitud: solicitudes[2] },
  { client_id: 'c4', first_name: 'María', last_name: 'Quispe', email: 'maria.q@design.co', status_cliente: true, solicitud: solicitudes[3] },
  { client_id: 'c5', first_name: 'Diego', last_name: 'Flores', email: 'dflores@fitness.app', status_cliente: true, solicitud: solicitudes[4] },
  { client_id: 'c6', first_name: 'Sofía', last_name: 'Ramírez', email: 'sofia.r@analytics.com', status_cliente: false, solicitud: solicitudes[5] },
  { client_id: 'c7', first_name: 'Andrés', last_name: 'Vega', email: 'andres.vega@blog.net', status_cliente: true, solicitud: solicitudes[6] },
  { client_id: 'c8', first_name: 'Valeria', last_name: 'Cruz', email: 'valeria.cruz@brand.pe', status_cliente: true, solicitud: solicitudes[7] },
]

export const MOCK_DASHBOARD: DashboardData = {
  counts: {
    proyectos_web: 12,
    proyectos_mobiles: 5,
    servicios: 8,
    blog: 24,
    tecnologias: 18,
    certificados: 6,
    faq: 10,
    clientes: MOCK_CLIENTES.length,
  },
  recentClients: MOCK_CLIENTES.slice(0, 3) as (Cliente & { solicitud: SolicitudCliente })[],
}
