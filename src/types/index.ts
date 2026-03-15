export interface ProyectoWeb {
  id: number;
  created_at: string;
  title: string;
  description: string;
  image_url: string | null;
  link_githud: string | null;
  link_proyect: string | null;
  client_id: string | null;
  technology: { name: string }[];
}

export interface ProyectoMobile {
  id: number;
  created_at: string;
  title: string;
  description: string;
  image_url: string | null;
  link_githud: string | null;
  link_proyect: string | null;
  technology: { name: string }[];
}

export interface SeccionServicio {
  id: number;
  created_at: string;
  titleSection: string;
  categoryService: string;
  descriptionSection: string;
  sectionId: string;
}

export interface ServicioSoftware {
  id: number;
  titleService: string;
  descriptionService: string;
  priceService: string;
  serviceCategory: string;
  listCharacter: {
    item: string;
  }[];
}

export interface BlogPublicacion {
  id: number;
  created_at: string;
  title: string;
  description: string;
  category: number;
}

export interface Tecnologia {
  id: number;
  nameTechnology: string;
  descriptionTechnology: string;
  categoryService: string;
}

export interface PortfolioStat {
  id: number;
  value: string;
  label: string;
  sort_order: number;
}

export interface ExperienciaLaboral {
  id: number;
  empresa: string;
  rol: string;
  periodo: string;
  ubicacion: string;
  tipo: "Tiempo completo" | "Freelance" | "Pasantía";
  highlight: boolean;
  logros: string[];
  sort_order: number;
}

export interface FormacionAcademica {
  id: number;
  titulo: string;
  subtitulo: string;
  institucion: string;
  periodo: string;
  badge: string | null;
  badge_highlight: boolean;
  descripcion: string;
  sort_order: number;
}

export interface Idioma {
  id: number;
  idioma: string;
  nivel: string;
  porcentaje: number;
  sort_order: number;
}

export interface Certificado {
  id: number;
  nombre: string;
  entidad: string;
  fecha: string;
  categoria: string;
  color: "green" | "blue" | "red" | "purple" | "yellow";
  sort_order: number;
}

export interface PreguntaFrecuente {
  id: number;
  pregunta: string;
  respuesta: string;
  sort_order: number;
}

export interface Cliente {
  clientId: string;
  firstName: string;
  lastName: string;
  email: string;
  statusCliente: boolean;
  solicitud: {
    clientId: string;
    serviceCategory: string;
    servicie: string;
    titleProyect: string;
    descriptionProyect: string;
  };
}

export interface SolicitudCliente {
  clientId: string;
  serviceCategory: string;
  servicie: string;
  titleProyect: string;
  descriptionProyect: string;
}

export interface DashboardData {
  counts: {
    proyectos_web: number;
    proyectos_mobiles: number;
    servicios: number;
    blog: number;
    tecnologias: number;
    certificados: number;
    faq: number;
    clientes: number;
  };
  recentClients: Cliente[];
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
}
