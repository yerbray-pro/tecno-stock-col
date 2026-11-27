/**
 * Configuración comercial de la landing. Deja vacíos los datos que aún no existen:
 * la landing muestra qué falta en lugar de simular contactos o capturas.
 */
export const CONTACTO_DEMO = {
  /** Correo donde se reciben solicitudes de demostración, p. ej. "ventas@tudominio.co". */
  correo: "",
  /** Número de WhatsApp con indicativo, solo dígitos, p. ej. "573001234567". */
  whatsapp: "",
};

/** Capturas reales de la app (URLs de .asset.json). Vacío = sección preparada sin simular interfaz. */
export const CAPTURAS_PRODUCTO: { src: string; alt: string; titulo: string }[] = [];
