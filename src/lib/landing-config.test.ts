import { describe, expect, it } from "vitest";
import { CAPTURAS_PRODUCTO, COSTOS_ACADEMICOS, PLANES_ACADEMICOS, enlaceWhatsApp } from "./landing-config";

describe("propuesta comercial académica de la landing", () => {
  const basico = PLANES_ACADEMICOS.find((p) => p.id === "basico");
  const pro = PLANES_ACADEMICOS.find((p) => p.id === "pro");
  it("Básico cuesta 89.000 COP mensuales", () => expect(basico?.mensualidad).toBe(89000));
  it("Básico contempla hasta 3 usuarios", () => expect(basico?.usuarios).toBe(3));
  it("Básico contempla 1.000 movimientos al mes", () => expect(basico?.movimientosMensuales).toBe(1000));
  it("Pro cuesta 129.000 COP mensuales", () => expect(pro?.mensualidad).toBe(129000));
  it("Pro contempla hasta 5 usuarios", () => expect(pro?.usuarios).toBe(5));
  it("Pro contempla 100 consultas IA al mes", () => expect(pro?.consultasIaMensuales).toBe(100));
  it("Pro contempla 1.000 movimientos al mes", () => expect(pro?.movimientosMensuales).toBe(1000));
  it("la implementación cuesta 200.000 COP una vez", () => expect(COSTOS_ACADEMICOS.implementacion).toBe(200000));
  it("cada bloque adicional cuesta 15.000 COP", () => expect(COSTOS_ACADEMICOS.bloqueAdicional).toBe(15000));
  it("cada bloque cubre hasta 500 movimientos", () => expect(COSTOS_ACADEMICOS.movimientosPorBloque).toBe(500));
});

describe("contacto de demostración", () => {
  it("abre el número comercial colombiano con el mensaje solicitado", () => {
    const url = new URL(enlaceWhatsApp("+57 3177984582") ?? "https://invalid.example");
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/573177984582");
    expect(url.searchParams.get("text")).toBe("Hola, vi la página de TecnoStock y me gustaría solicitar una demostración del sistema de inventario para mi negocio");
  });
  it("no inventa un contacto si falta el número", () => expect(enlaceWhatsApp("")).toBeNull());
  it("no utiliza un número colombiano incompleto", () => expect(enlaceWhatsApp("57317")).toBeNull());
});

describe("capturas reales del producto", () => {
  it("presenta cinco pantallas reales con Análisis separado", () =>
    expect(CAPTURAS_PRODUCTO.map((c) => c.id)).toEqual(["dashboard", "inventario", "analisis", "movimientos", "asistente-ia"]));
  it("las capturas disponibles tienen una URL válida", () => {
    for (const c of CAPTURAS_PRODUCTO.filter((captura) => captura.src)) {
      expect(c.src).toMatch(/^(\/capturas\/[a-z-]+\.(png|webp))$/);
      expect(c.alt).toContain("Captura real");
    }
  });
  it("Movimientos no reutiliza la foto de IA como si fuera suya", () => {
    const movimientos = CAPTURAS_PRODUCTO.find((c) => c.id === "movimientos");
    const ia = CAPTURAS_PRODUCTO.find((c) => c.id === "asistente-ia");
    expect(movimientos?.src).toBe("/capturas/movimientos.webp");
    expect(ia?.src).toBe("/capturas/asistente-ia-oscuro.png");
    expect(ia?.titulo).toContain("IA");
    expect(ia?.alt).toContain("asistente");
  });
  it("Inventario muestra su propia pantalla en ambos temas y Análisis va separado", () => {
    const inventario = CAPTURAS_PRODUCTO.find((c) => c.id === "inventario");
    const analisis = CAPTURAS_PRODUCTO.find((c) => c.id === "analisis");
    expect(inventario?.src).toBe("/capturas/inventario-claro.png");
    expect(inventario?.srcOscuro).toBeUndefined();
    expect(analisis?.src).toBe("/capturas/inventario-oscuro.png");
    expect(analisis?.titulo).toContain("Análisis");
  });
});