import { createFileRoute } from "@tanstack/react-router";

// Herramienta temporal de diagnóstico para recuperar capturas propias de Lovable.
// Solo permite las cuatro rutas explícitas; no admite URLs externas arbitrarias.
const archivos = [
  "/__l5e/assets-v1/44156735-552d-4d94-a2be-075f2a8b0aa2/dashboard-claro.png",
  "/__l5e/assets-v1/cf1716fa-b756-4125-b192-143604b3138e/inventario-claro.png",
  "/__l5e/assets-v1/b5d76eae-d616-488d-846d-7569e91bce13/inventario-oscuro.png",
  "/__l5e/assets-v1/d1e62486-e90c-47b7-945f-c3709168ea77/movimientos-oscuro.png",
] as const;
const hosts = [
  "https://tecno-stock-col.lovable.app",
  "https://id-preview--496f3f67-344d-4c81-83f6-450b1965b8ae.lovable.app",
] as const;
export const Route = createFileRoute("/api/asset-export-preview")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const u = new URL(request.url);
        const id = Number(u.searchParams.get("id"));
        const origen = Number(u.searchParams.get("host") ?? "0");
        if (!Number.isInteger(id) || id < 0 || id >= archivos.length || !Number.isInteger(origen) || origen < 0 || origen >= hosts.length)
          return Response.json({ ok: false, error: "Parámetros inválidos" }, { status: 400 });
        const url = hosts[origen] + archivos[id];
        try {
          const respuesta = await fetch(url, { signal: AbortSignal.timeout(15000) });
          const tipo = respuesta.headers.get("content-type") || "";
          const bytes = await respuesta.arrayBuffer();
          if (!respuesta.ok || !tipo.startsWith("image/")) {
            return Response.json({ ok: false, status: respuesta.status, tipo, bytes: bytes.byteLength }, { headers: { "cache-control": "no-store" } });
          }
          const numeroParte = Math.max(0, Number(u.searchParams.get("part") ?? 0));
          const tamParte = 65536;
          const offset = numeroParte * tamParte;
          const recorte = new Uint8Array(bytes.slice(offset, offset + tamParte));
          const base64 = Buffer.from(recorte).toString("base64");
          return Response.json({ ok: true, tipo, totalBytes: bytes.byteLength, part: numeroParte, totalParts: Math.ceil(bytes.byteLength / tamParte), base64 }, { headers: { "cache-control": "no-store" } });
        } catch (e) {
          return Response.json({ ok: false, error: e instanceof Error ? e.message : String(e) }, { headers: { "cache-control": "no-store" } });
        }
      },
    },
  },
});
