import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  AlertTriangle, ArrowRight, BarChart3, Boxes, Brain, ClipboardList, ImageOff, LayoutDashboard,
  Mail, MessageCircle, PackageCheck, ShieldCheck, Truck, Users, ArrowLeftRight, Check, Info,
} from "lucide-react";
import { BotonTema } from "@/components/BotonTema";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CAPTURAS_PRODUCTO, CONTACTO_DEMO } from "@/lib/landing-config";

const URL = "https://tecno-stock-col.lovable.app/landing";
const TITULO = "TecnoStock — Inventario sin faltantes para tiendas de tecnología";
const DESC = "Controla productos, entradas, salidas y reposición de tu tienda de tecnología en Colombia. Solicita una demostración de TecnoStock.";

export const Route = createFileRoute("/landing")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESC },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: Landing,
});

const PROBLEMAS = [
  { icono: Boxes, titulo: "Productos sin control", texto: "Hojas de cálculo desactualizadas, referencias duplicadas y existencias que no coinciden con la bodega." },
  { icono: ClipboardList, titulo: "Movimientos sin registro", texto: "Entradas y salidas anotadas a mano o sin anotar, sin saber quién las hizo ni por qué." },
  { icono: AlertTriangle, titulo: "Reposición a ciegas", texto: "Te enteras de que un producto se agotó cuando el cliente ya lo está pidiendo en el mostrador." },
];

const BENEFICIOS = [
  "Existencias actualizadas al instante en todas las pantallas",
  "Cada entrada y salida queda registrada con su responsable",
  "Alertas cuando un producto llega a su stock mínimo",
  "Historial inmutable: los errores se corrigen con un movimiento nuevo",
  "Órdenes de compra y recepciones parciales por proveedor",
  "Funciona en computador y celular, con modo oscuro",
];

const CARACTERISTICAS = [
  { icono: LayoutDashboard, titulo: "Dashboard", texto: "Resumen del inventario, alertas de stock bajo y actividad reciente." },
  { icono: Boxes, titulo: "Inventario", texto: "Catálogo con categoría, marca, modelo, precio de compra y stock mínimo." },
  { icono: ArrowLeftRight, titulo: "Movimientos", texto: "Entradas y salidas atómicas que nunca dejan el stock en negativo." },
  { icono: Truck, titulo: "Proveedores", texto: "Catálogo de precios por proveedor y órdenes de compra." },
  { icono: PackageCheck, titulo: "Recepciones", texto: "Recibe mercancía total o parcial y actualiza existencias automáticamente." },
  { icono: BarChart3, titulo: "Análisis", texto: "Recomendaciones de reposición según stock mínimo y ritmo de salidas." },
  { icono: Brain, titulo: "Asistente de IA", texto: "Explica tu inventario en lenguaje sencillo, solo para el administrador." },
  { icono: Users, titulo: "Control de usuarios", texto: "Roles de administrador y trabajador; solo el administrador crea cuentas." },
];

const PREGUNTAS = [
  { p: "¿Necesito instalar algo?", r: "No. TecnoStock funciona en el navegador del computador o del celular. La implementación incluye la configuración inicial de tu cuenta y la carga de tu catálogo." },
  { p: "¿Cuántos usuarios puedo tener?", r: "El administrador crea las cuentas de su equipo y les asigna el rol de trabajador. Los trabajadores consultan el inventario y registran entradas, salidas y recepciones; no pueden crear cuentas ni cambiar roles." },
  { p: "¿Qué tan seguros están mis datos?", r: "Cada acceso requiere iniciar sesión con correo y contraseña. Los permisos se comprueban en el servidor, el stock solo cambia mediante movimientos registrados y el historial no se puede borrar ni editar." },
  { p: "¿Cómo se cuentan los movimientos?", r: "Cada entrada o salida de mercancía es un movimiento. La mensualidad incluye 1.000 al mes; después se cobran bloques de 500 movimientos adicionales." },
  { p: "¿Puedo manejar varias tiendas o empresas?", r: "Todavía no. El modelo multiempresa es una funcionalidad proyectada; hoy cada instalación atiende a una tienda." },
  { p: "¿El cobro es automático?", r: "Aún no. Los cobros automáticos son una funcionalidad proyectada; por ahora la facturación del servicio se acuerda directamente." },
];

function Landing() {
  return (
    <div className="landing min-h-screen bg-canvas text-ink">
      <header className="sticky top-0 z-30 border-b border-line bg-canvas/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#inicio" className="flex items-center gap-2 font-display text-lg font-semibold">
            <span className="grid size-8 place-items-center rounded-lg bg-brand text-primary-foreground"><Boxes className="size-4" /></span>
            TecnoStock
          </a>
          <div className="hidden items-center gap-6 text-sm text-ink-soft md:flex">
            <a href="#caracteristicas" className="hover:text-ink">Características</a>
            <a href="#precios" className="hover:text-ink">Precios</a>
            <a href="#preguntas" className="hover:text-ink">Preguntas</a>
          </div>
          <div className="flex items-center gap-2">
            <BotonTema />
            <Link to="/auth" className="hidden rounded-lg px-3 py-2 text-sm font-medium text-ink-soft hover:text-ink sm:inline-flex">Ingresar</Link>
            <a href="#contacto" className="rounded-lg bg-brand px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 sm:px-4">Demostración</a>
          </div>
        </nav>
      </header>

      <main>
        {/* 1. Portada */}
        <section id="inicio" className="relative overflow-hidden">
          <div aria-hidden className="landing-glow pointer-events-none absolute inset-0" />
          <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:pb-28">
            <p className="landing-reveal inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs font-medium text-ink-soft">
              <span className="size-1.5 rounded-full bg-teal" /> Para tiendas de tecnología en Colombia
            </p>
            <h1 className="landing-reveal mt-6 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Que ningún cliente se vaya porque <span className="text-brand">se te agotó</span> el producto.
            </h1>
            <p className="landing-reveal mt-6 max-w-2xl text-lg text-ink-soft">
              TecnoStock controla tus existencias, registra cada entrada y salida y te avisa cuándo reponer, antes de que el faltante llegue al mostrador.
            </p>
            <div className="landing-reveal mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#contacto" className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 font-medium text-primary-foreground shadow-sm hover:opacity-90">
                Solicitar una demostración <ArrowRight className="size-4" />
              </a>
              <a href="#caracteristicas" className="inline-flex items-center justify-center rounded-lg border border-line bg-panel px-6 py-3 font-medium hover:border-brand/40">
                Ver características
              </a>
            </div>
          </div>
        </section>

        {/* 2. Problema */}
        <Seccion id="problema" etiqueta="El problema" titulo="Manejar inventario a mano cuesta ventas">
          <div className="grid gap-4 md:grid-cols-3">
            {PROBLEMAS.map(({ icono: I, titulo, texto }) => (
              <article key={titulo} className="rounded-xl border border-line bg-panel p-6">
                <I className="size-6 text-rose" />
                <h3 className="mt-4 font-display text-lg font-semibold">{titulo}</h3>
                <p className="mt-2 text-sm text-ink-soft">{texto}</p>
              </article>
            ))}
          </div>
        </Seccion>

        {/* 3. Solución */}
        <Seccion id="solucion" etiqueta="La solución" titulo="TecnoStock: un solo lugar para todo tu inventario" fondo>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <p className="text-lg text-ink-soft">
              Diseñado para pequeñas y medianas tiendas de celulares, computadores y accesorios. Tu equipo registra los movimientos desde el celular y tú ves el estado real del negocio en cualquier momento.
            </p>
            <ul className="grid gap-3">
              {BENEFICIOS.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-teal/15 text-teal"><Check className="size-3.5" /></span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </Seccion>

        {/* 4. Características */}
        <Seccion id="caracteristicas" etiqueta="Características" titulo="Todo lo que tu tienda necesita, nada que no use">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CARACTERISTICAS.map(({ icono: I, titulo, texto }) => (
              <article key={titulo} className="landing-card rounded-xl border border-line bg-panel p-5">
                <span className="grid size-10 place-items-center rounded-lg bg-brand/10 text-brand"><I className="size-5" /></span>
                <h3 className="mt-4 font-display font-semibold">{titulo}</h3>
                <p className="mt-1.5 text-sm text-ink-soft">{texto}</p>
              </article>
            ))}
          </div>
        </Seccion>

        {/* 5. Vista del producto */}
        <Seccion id="producto" etiqueta="Vista del producto" titulo="Así se ve TecnoStock" fondo>
          {CAPTURAS_PRODUCTO.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {CAPTURAS_PRODUCTO.map((c) => (
                <figure key={c.src} className="overflow-hidden rounded-xl border border-line bg-panel">
                  <img src={c.src} alt={c.alt} loading="lazy" className="w-full" />
                  <figcaption className="p-4 text-sm font-medium">{c.titulo}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-xl border border-dashed border-line bg-panel p-10 text-center">
              <ImageOff className="size-8 text-ink-faint" />
              <p className="mt-4 font-medium">Capturas reales en preparación</p>
              <p className="mt-2 max-w-md text-sm text-ink-soft">Pronto verás aquí pantallas reales del Dashboard, Inventario y Movimientos. Mientras tanto, pide una demostración en vivo.</p>
            </div>
          )}
        </Seccion>

        {/* 6. Precios */}
        <Seccion id="precios" etiqueta="Precios propuestos" titulo="Un precio claro, sin sorpresas">
          <div className="grid gap-4 md:grid-cols-3">
            <Precio titulo="Implementación" valor="$200.000" nota="Pago único" detalle="Configuración de la cuenta, carga del catálogo y acompañamiento inicial." />
            <Precio titulo="Mensualidad" valor="$89.000" nota="al mes" detalle="Todas las características e incluye 1.000 movimientos al mes." destacado />
            <Precio titulo="Movimientos adicionales" valor="$15.000" nota="por bloque de 500" detalle="Solo si superas los 1.000 movimientos incluidos en el mes." />
          </div>
          <p className="mt-6 flex items-start gap-2 text-sm text-ink-soft">
            <Info className="mt-0.5 size-4 shrink-0" />
            Valores en pesos colombianos (COP). El modelo multiempresa y los cobros automáticos son funcionalidades proyectadas, no disponibles actualmente.
          </p>
        </Seccion>

        {/* 7. Preguntas */}
        <Seccion id="preguntas" etiqueta="Preguntas frecuentes" titulo="Resolvemos tus dudas" fondo>
          <Accordion type="single" collapsible className="mx-auto max-w-3xl rounded-xl border border-line bg-panel px-5">
            {PREGUNTAS.map(({ p, r }) => (
              <AccordionItem key={p} value={p} className="border-line">
                <AccordionTrigger className="text-left font-medium">{p}</AccordionTrigger>
                <AccordionContent className="text-ink-soft">{r}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Seccion>

        {/* 8. Contacto */}
        <Seccion id="contacto" etiqueta="Demostración" titulo="Mira TecnoStock funcionando con tus productos">
          <Contacto />
        </Seccion>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>TecnoStock · Inventario para tiendas de tecnología</span>
          <Link to="/auth" className="hover:text-ink">Ingresar a la aplicación</Link>
        </div>
      </footer>
    </div>
  );
}

function Seccion({ id, etiqueta, titulo, fondo, children }: { id: string; etiqueta: string; titulo: string; fondo?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-16 py-16 sm:py-24 ${fondo ? "bg-panel/60 border-y border-line" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal">{etiqueta}</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">{titulo}</h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Precio({ titulo, valor, nota, detalle, destacado }: { titulo: string; valor: string; nota: string; detalle: string; destacado?: boolean }) {
  return (
    <article className={`rounded-xl border bg-panel p-6 ${destacado ? "border-brand ring-3 ring-brand/15" : "border-line"}`}>
      <h3 className="font-display font-semibold">{titulo}</h3>
      <p className="mt-4 font-display text-4xl font-semibold tracking-tight">{valor} <span className="text-sm font-normal text-ink-soft">COP</span></p>
      <p className="text-sm text-ink-soft">{nota}</p>
      <p className="mt-4 text-sm text-ink-soft">{detalle}</p>
    </article>
  );
}

function Contacto() {
  const { correo, whatsapp } = CONTACTO_DEMO;
  const asunto = encodeURIComponent("Solicitud de demostración de TecnoStock");
  const mensaje = encodeURIComponent("Hola, quiero agendar una demostración de TecnoStock para mi tienda.");
  if (!correo && !whatsapp) {
    return (
      <div className="rounded-xl border border-dashed border-amber/50 bg-panel p-8">
        <p className="flex items-center gap-2 font-medium"><Info className="size-4 text-amber" /> Canal de contacto pendiente de configurar</p>
        <p className="mt-2 max-w-xl text-sm text-ink-soft">Las solicitudes de demostración se habilitarán cuando se configure un correo o un WhatsApp comercial. Ninguna solicitud se envía desde esta página por ahora.</p>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {correo && (
        <a href={`mailto:${correo}?subject=${asunto}&body=${mensaje}`} className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 font-medium text-primary-foreground hover:opacity-90">
          <Mail className="size-4" /> Escribir a {correo}
        </a>
      )}
      {whatsapp && (
        <a href={`https://wa.me/${whatsapp}?text=${mensaje}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal px-6 py-3 font-medium text-primary-foreground hover:opacity-90">
          <MessageCircle className="size-4" /> Escribir por WhatsApp
        </a>
      )}
      <p className="flex items-center gap-2 text-sm text-ink-soft sm:ml-2"><ShieldCheck className="size-4" /> Te respondemos para agendar la llamada.</p>
    </div>
  );
}
