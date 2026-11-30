import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  AlertTriangle, ArrowRight, BarChart3, Boxes, Brain, ClipboardList, ImageOff, LayoutDashboard,
  Mail, MessageCircle, PackageCheck, Truck, Users, ArrowLeftRight, Check, Info,
} from "lucide-react";
import { BotonTema } from "@/components/BotonTema";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { CAPTURAS_PRODUCTO, CONTACTO_DEMO, COSTOS_ACADEMICOS, MENSAJE_DEMO, PLANES_ACADEMICOS, enlaceWhatsApp, pesosColombianos } from "@/lib/landing-config";

const URL = "https://tecno-stock-col.lovable.app/landing";
const TITULO = "TecnoStock — Inventario para tiendas de tecnología en Colombia";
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
  { p: "¿Cuántos usuarios puedo tener?", r: "La propuesta académica contempla hasta 3 usuarios en Básico y hasta 5 en Pro. Estos límites comerciales aún no están implementados. En el MVP, solo el administrador crea las cuentas de su equipo." },
  { p: "¿Qué tan seguros están mis datos?", r: "Cada acceso requiere iniciar sesión con correo y contraseña. Los permisos se comprueban en el servidor, el stock solo cambia mediante movimientos registrados y el historial no se puede borrar ni editar." },
  { p: "¿Cómo se cuentan los movimientos?", r: "Cada entrada o salida de mercancía es un movimiento. Ambos planes propuestos incluyen hasta 1.000 mensuales y contemplan $15.000 COP por cada bloque de hasta 500 adicionales. El conteo comercial por empresa y los cobros aún no están implementados." },
  { p: "¿Qué incluye la inteligencia artificial?", r: "El MVP tiene un asistente IA para el administrador. La propuesta del plan Pro contempla un asistente con Gemini y hasta 100 consultas mensuales; este límite comercial por empresa es futuro, no una cuota activa de este plan." },
  { p: "¿Puedo manejar varias tiendas o empresas?", r: "Todavía no. El modelo multiempresa es una funcionalidad proyectada; hoy cada instalación atiende a una tienda." },
  { p: "¿Estos planes ya se pueden contratar?", r: "Los precios y límites son una propuesta comercial académica del proyecto universitario. No son suscripciones activas. El modelo multiempresa, los límites comerciales por empresa y los cobros automáticos requieren implementación y pruebas." },
];

function Landing() {
  return (
    <div className="landing min-h-screen overflow-x-clip bg-canvas text-ink">
      <header className="sticky top-0 z-30 border-b border-line bg-canvas/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#inicio" className="flex items-center gap-2 font-display text-lg font-semibold">
            <span className="grid size-8 place-items-center rounded-lg bg-brand text-primary-foreground"><Boxes className="size-4" /></span>
            TecnoStock
          </a>
          <div className="hidden items-center gap-4 text-sm text-ink-soft lg:flex">
            <a href="#caracteristicas" className="hover:text-ink">Características</a>
            <a href="#producto" className="hover:text-ink">Producto</a>
            <a href="#precios" className="hover:text-ink">Precios</a>
            <a href="#preguntas" className="hover:text-ink">Preguntas</a>
          </div>
          <div className="flex w-full items-center justify-end gap-2 sm:w-auto">
            <BotonTema />
            <Button asChild variant="ghost" className="px-2 sm:px-3"><Link to="/auth">Ingresar</Link></Button>
            <BotonDemo className="px-2 sm:px-4">Demostración</BotonDemo>
          </div>
        </nav>
        <nav aria-label="Explorar secciones de TecnoStock" className="landing-mobile-nav border-t border-line/70 px-3 py-2 lg:hidden">
          <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto overscroll-x-contain sm:px-3">
            <a href="#caracteristicas">Características</a>
            <a href="#producto">Capturas</a>
            <a href="#precios">Precios</a>
            <a href="#preguntas">Preguntas</a>
            <a href="#contacto">Contacto</a>
          </div>
        </nav>
      </header>

      <main>
        {/* 1. Portada */}
        <section id="inicio" className="landing-glow relative overflow-hidden">
          <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20 lg:pb-20">
            <p className="landing-reveal inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs font-medium text-ink-soft">
              <span className="size-1.5 rounded-full bg-teal" /> Para tiendas de tecnología en Colombia
            </p>
            <h1 className="landing-reveal mt-6 max-w-3xl font-display text-3xl font-semibold leading-tight min-[380px]:text-4xl sm:text-5xl lg:text-6xl">
              TecnoStock<br /><span className="text-brand">Tu inventario, bajo control.</span>
            </h1>
            <p className="landing-reveal mt-6 max-w-2xl text-lg text-ink-soft">
              TecnoStock controla tus existencias, registra cada entrada y salida y te avisa cuándo reponer, antes de que el faltante llegue al mostrador.
            </p>
            <div className="landing-reveal mt-8 flex flex-col gap-3 sm:flex-row">
              <BotonDemo className="h-12 px-6">Solicitar demostración <ArrowRight className="size-4" /></BotonDemo>
              <Button asChild variant="outline" className="h-12 px-6"><a href="#caracteristicas">Ver características</a></Button>
            </div>
          </div>
        </section>

        {/* 2. Problema */}
        <Seccion id="problema" etiqueta="El problema" titulo="Manejar inventario a mano cuesta ventas">
          <div className="grid gap-4 md:grid-cols-3">
            {PROBLEMAS.map(({ icono: I, titulo, texto }) => (
              <article key={titulo} className="landing-card rounded-xl border border-line bg-panel p-6">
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
            <div className="grid min-w-0 gap-4 sm:gap-5 lg:grid-cols-2">
              {CAPTURAS_PRODUCTO.map((c) => (
                <figure key={c.id} className={`landing-card landing-shot min-w-0 overflow-hidden rounded-lg border border-line bg-panel ${c.id === "analisis" ? "lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-xl" : ""}`}>
                  <div className="flex aspect-[16/10] min-w-0 items-center justify-center overflow-hidden border-b border-line bg-canvas p-1.5 sm:p-2">
                    {c.src ? <>
                      <img src={c.src} alt={c.alt} loading="lazy" className={`landing-shot-img h-full w-full object-contain ${c.srcOscuro ? "dark:hidden" : ""}`} />
                      {c.srcOscuro && <img src={c.srcOscuro} alt={`${c.alt} en modo oscuro`} loading="lazy" className="landing-shot-img hidden h-full w-full object-contain dark:block" />}
                    </> : (
                      <div className="flex flex-col items-center gap-3 px-4 text-center text-ink-faint">
                        <ImageOff className="size-7" aria-hidden="true" />
                        <span className="text-sm">Captura real pendiente</span>
                      </div>
                    )}
                  </div>
                  <figcaption className="p-4 sm:p-5"><h3 className="font-display font-semibold">{c.titulo}</h3><p className="mt-1 text-sm text-ink-soft">{c.descripcion}</p></figcaption>
                </figure>
              ))}
            </div>
            {CAPTURAS_PRODUCTO.some((c) => !c.src) && <p className="mt-5 text-sm text-ink-soft">La captura real de Movimientos está pendiente. Puedes conocer el MVP en una demostración.</p>}
        </Seccion>

        {/* 6. Precios */}
        <Seccion id="precios" etiqueta="Modelo de negocio académico" titulo="Dos planes para acompañar tu tienda">
          <p className="mb-8 max-w-3xl text-ink-soft">Propuesta comercial académica. Estos planes, precios y límites no son suscripciones ni cobros implementados en el MVP.</p>
          <div className="grid gap-6 md:grid-cols-2">
            {PLANES_ACADEMICOS.map((plan) => <Precio key={plan.id} plan={plan} />)}
          </div>
          <div className="mt-8 grid gap-6 border-y border-line py-6 md:grid-cols-2">
            <div><h3 className="font-semibold">Implementación inicial · {pesosColombianos(COSTOS_ACADEMICOS.implementacion)}</h3><p className="mt-2 text-sm text-ink-soft">Pago único por empresa para configuración, carga inicial y capacitación.</p></div>
            <div><h3 className="font-semibold">Uso adicional · {pesosColombianos(COSTOS_ACADEMICOS.bloqueAdicional)}</h3><p className="mt-2 text-sm text-ink-soft">Por cada bloque de hasta {COSTOS_ACADEMICOS.movimientosPorBloque} movimientos adicionales después de los 1.000 incluidos.</p></div>
          </div>
          <p className="mt-6 flex items-start gap-2 text-sm text-ink-soft">
            <Info className="mt-0.5 size-4 shrink-0" />
            El MVP actual incluye autenticación, inventario, movimientos, proveedores, análisis y asistente IA. El funcionamiento multiempresa, los límites comerciales por empresa y los cobros automáticos son futuros: requieren implementación y pruebas.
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
    <section id={id} className={`scroll-mt-32 py-14 sm:scroll-mt-28 sm:py-20 lg:py-24 ${fondo ? "bg-panel/60 border-y border-line" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal">{etiqueta}</p>
        <h2 className="mt-3 max-w-2xl font-display text-2xl font-semibold leading-tight sm:text-3xl lg:text-4xl">{titulo}</h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Precio({ plan }: { plan: (typeof PLANES_ACADEMICOS)[number] }) {
  return (
    <article className={`landing-price landing-card flex min-w-0 flex-col rounded-lg border bg-panel p-6 sm:p-8 ${plan.id === "pro" ? "border-brand ring-3 ring-brand/15" : "border-line"}`}>
      <h3 className="font-display text-xl font-semibold">{plan.nombre}</h3>
      <p className="mt-4 font-display text-3xl font-semibold">{pesosColombianos(plan.mensualidad)}</p>
      <p className="mt-1 text-sm text-ink-soft">mensuales</p>
      <ul className="my-6 flex-1 space-y-3 text-sm">
        {[...plan.prestaciones, `Hasta ${plan.usuarios} usuarios`, ...(plan.consultasIaMensuales ? [`Hasta ${plan.consultasIaMensuales} consultas de IA mensuales`] : []), `Hasta ${plan.movimientosMensuales.toLocaleString("es-CO")} movimientos mensuales`].map((beneficio) => <li key={beneficio} className="flex gap-3"><Check className="mt-0.5 size-4 shrink-0 text-teal" /><span>{beneficio}</span></li>)}
      </ul>
      <BotonDemo className="w-full">Solicitar demostración <ArrowRight /></BotonDemo>
    </article>
  );
}

function BotonDemo({ children, className = "" }: { children: ReactNode; className?: string }) {
  const href = enlaceWhatsApp(CONTACTO_DEMO.whatsapp);
  return <Button asChild className={`bg-brand text-primary-foreground hover:bg-brand/90 ${className}`}><a href={href ?? "#contacto"} {...(href ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a></Button>;
}

function Contacto() {
  const { correo, whatsapp } = CONTACTO_DEMO;
  const asunto = encodeURIComponent("Solicitud de demostración de TecnoStock");
  const mensaje = encodeURIComponent(MENSAJE_DEMO);
  const href = enlaceWhatsApp(whatsapp);
  if (!correo && !href) {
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
        <Button asChild className="h-12"><a href={`mailto:${correo}?subject=${asunto}&body=${mensaje}`}>
          <Mail className="size-4" /> Escribir a {correo}
        </a></Button>
      )}
      {href && (
        <BotonDemo className="h-12 px-6"><MessageCircle className="size-4" /> Contacto</BotonDemo>
      )}
      <p className="max-w-lg text-sm text-ink-soft sm:ml-2">Se abrirá WhatsApp con el mensaje preparado. Tú decides cuándo enviarlo; esta página no envía solicitudes automáticamente.</p>
    </div>
  );
}
