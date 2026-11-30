
/**
 * Configuración comercial de la landing. Deja vacíos los datos que aún no existen:
 * la landing muestra qué falta en lugar de simular contactos o capturas.
 */
export const CONTACTO_DEMO = {
  /** Correo donde se reciben solicitudes de demostración, p. ej. "ventas@tudominio.co". */
  correo: "",
  /** Número comercial confirmado, con indicativo colombiano y solo dígitos. */
  whatsapp: "573177984582",
};

export const MENSAJE_DEMO = "Hola, vi la página de TecnoStock y me gustaría solicitar una demostración del sistema de inventario para mi negocio";

/** Un número ausente o inválido no produce un contacto ficticio. */
export function enlaceWhatsApp(numero: string): string | null {
  const digitos = numero.replace(/[\s+()-]/g, "");
  if (!/^573\d{9}$/.test(digitos)) return null;
  return `https://wa.me/${digitos}?text=${encodeURIComponent(MENSAJE_DEMO)}`;
}

/** Propuesta académica: no aplica cuotas, permisos ni cobros a la aplicación. */
export const PLANES_ACADEMICOS = [
  {
    id: "basico", nombre: "Plan Básico", mensualidad: 89000, usuarios: 3,
    movimientosMensuales: 1000, consultasIaMensuales: 0,
    prestaciones: ["Control de inventario, productos y stock", "Registro de entradas y salidas", "Historial de movimientos", "Alertas de existencias"],
  },
  {
    id: "pro", nombre: "Plan Pro", mensualidad: 129000, usuarios: 5,
    movimientosMensuales: 1000, consultasIaMensuales: 100,
    prestaciones: ["Todo lo incluido en el plan Básico", "Gestión de proveedores y órdenes de compra", "Análisis y reportes", "Asistente con inteligencia artificial Gemini"],
  },
] as const;

export const COSTOS_ACADEMICOS = { implementacion: 200000, bloqueAdicional: 15000, movimientosPorBloque: 500 } as const;
export const pesosColombianos = (valor: number) => `$${valor.toLocaleString("es-CO")} COP`;

/** Solo capturas reales adjuntadas; src vacío conserva el espacio sin simular datos. */
export const CAPTURAS_PRODUCTO: {
  id: string; src: string; srcOscuro?: string; alt: string; titulo: string; descripcion: string;
}[] = [
  {
    id: "dashboard", src: "/capturas/dashboard-claro.png", titulo: "Dashboard",
    alt: "Captura real del Dashboard de TecnoStock",
    descripcion: "Productos, valor del inventario, alertas de stock bajo y actividad reciente.",
  },
  {
    id: "inventario", src: "/capturas/inventario-claro.png", titulo: "Inventario",
    alt: "Captura real del Inventario de TecnoStock",
    descripcion: "Catálogo con categoría, marca, modelo, precio de compra y stock mínimo.",
  },
  {
    id: "movimientos", src: "/capturas/movimientos.webp", titulo: "Movimientos",
    alt: "Captura real del módulo Movimientos de TecnoStock, con formulario de entradas y salidas e historial",
    descripcion: "Controla entradas y salidas de productos, registra el responsable y consulta el historial con filtros por tipo y fecha.",
  },
  {
    id: "asistente-ia", src: "/capturas/asistente-ia-oscuro.png", titulo: "Asistente inteligente con IA",
    alt: "Captura real del asistente TecnoStock IA con preguntas sugeridas",
    descripcion: "Consulta existencias, productos por reponer, promociones y movimientos mediante preguntas en lenguaje natural, utilizando datos reales de TecnoStock.",
  },
  {
    id: "analisis", src: "/capturas/inventario-oscuro.png", titulo: "Análisis y recomendaciones",
    alt: "Captura real de la pantalla Análisis y recomendaciones de TecnoStock",
    descripcion: "Consulta tendencias, movimientos por mes y recomendaciones de reposición.",
  },
];
