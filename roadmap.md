# TecnoStock: entrega y seguridad

## Finalización de landing comercial en el borrador
- [x] Verificar tarifas finales: Básico 89.000, Pro 129.000, implementación 200.000 y bloque de 500 adicionales 15.000 COP tras los 1.000 incluidos.
- [x] Actualizar el mensaje exacto de WhatsApp compartido por demostración y Contacto, sin modificar capturas.
- [x] Confirmar el número comercial: el propietario ratificó +57 3177984582.
- [x] Verificar /landing sin sesión, Ingresar a /auth, mensaje exacto de WhatsApp (destino interceptado sin envío), precios y móvil sin desbordamiento; 16 pruebas pasan y compilación correcta.
- [x] Los cuatro recursos CDN responden HTTP 200 como imágenes tanto en el borrador local como en tecno-stock-col.lovable.app; no se modificaron ni reemplazaron.
- [ ] Revisar /landing en el proyecto integrado antes de publicar. Bloqueado: requiere aceptación manual del borrador por el propietario; no se integra ni publica automáticamente.
- [x] Actualizar planes académicos y límites sin modificar las funcionalidades privadas.
- [x] Conectar demostración/contacto a WhatsApp confirmado (+57 3177984582).
- [x] Preparar tres espacios para capturas reales sin interfaces simuladas.
- [x] Incorporar las cuatro capturas reales adjuntadas (Dashboard claro, Inventario claro/oscuro, Movimientos oscuro) como recursos del CDN y mostrarlas en la vista del producto.
- [x] Comprobar acceso público, enlaces, temas y computador/celular (1280/390 px); 148 pruebas pasan, compilación correcta y las tres capturas cargan en claro, oscuro y móvil sin errores de consola, sin SQL ni publicación.

## Solicitud del 11 de noviembre: proveedores y recepciones
- [ ] Separar administración /proveedores y recepción /recepciones para ambos roles, con datos reales compartidos.
- [ ] Preparar SQL manual de roles, consulta limitada, precios de catálogo y recepción atómica/idempotente; no ejecutarlo.
- [ ] Ampliar pruebas y documentar resultados, archivos y verificación real pendiente; sin publicar.
- [ ] Verificar flujo persistente administrador/trabajador y Realtime. Bloqueado: tablas ts_ no instaladas, sin sesión externa disponible.

## Solicitud del 10 de noviembre: IA y presentación
- [x] Confirmar main como rama sincronizada: confirmado por el usuario, sin cambiar Git ni producción.
- [x] Implementar asistente IA administrativo, salida estricta y cuota duradera propuesta; llamada real de contrato válida con muestra técnica sintética.
- [x] Mejorar Dashboard, filtros de Análisis, búsqueda/paginación de Inventario y motivo/observación en movimientos reutilizando datos compartidos.
- [x] Revisar SQL manual de compras: permisos implícitos, dependencia SECURITY DEFINER/owner, orden de bloqueo e historial; no ejecutado.
- [x] Ejecutar 84 pruebas, comprobar build OK y rechazo HTTP 401 sin sesión; entregar docs/IA_PREVIEW_QA.md.
- [ ] Activar/probar asistente completo en Vercel Preview. Bloqueado: variables del servidor externo, SQL ts_ia_control no instalado y sesión administrativa no disponible aquí.
- [ ] Validar presentación de las cinco pantallas privadas y Realtime con datos/sesiones reales. Bloqueado: conexión externa y sesión no disponibles en este entorno.

## Revisión prioritaria: datos compartidos, reposición y trabajadores
- [x] Confirmar en código que Dashboard, Inventario, Análisis y Proveedores usan la misma consulta y que movimientos/Realtime invalidan esa clave compartida.
- [x] Confirmar reposición para cantidad <= stock_minimo, el caso Prueba TecnoStock 001 (1/2) y la etiqueta Agotado — Urgente; 59 pruebas y compilación correctas.
- [x] Verificar el rol user en user_roles antes de informar éxito, bloquear envíos simultáneos y evitar que una recarga fallida cambie el resultado de la creación.
- [x] Comprobar en navegador la redirección de una ruta privada a /auth sin errores de página; no había sesión para ejercer datos reales.
- [ ] Validar sincronización, producto real, creación/rol y ausencia de duplicados en Supabase. Bloqueado: sin conexión, variables, sesión autorizada ni SQL de compras instalado en este entorno.

## Prioridades del 9 de noviembre
- [x] Corregir verificación del trigger y restringir promociones expuestas, menú y URL de compras; SQL de permisos propuesto.
- [x] Unificar clasificación de stock y recomendaciones sin historial; reproducir cinco fallas y confirmar correcciones.
- [x] Preparar proveedores, catálogo, órdenes y recepción atómica con SQL manual revisable, sin datos demo activos.
- [x] Mejorar Dashboard con datos compartidos reales, categorías y últimos movimientos.
- [x] Ejecutar 57 pruebas automáticas, revisar compilación correcta y entregar docs/ENTREGA_QA.md.
- [ ] Revisar/instalar SQL compras/productos/roles y probar admin/trabajador reales. Bloqueado: sin conexión externa, credenciales o esquema inspeccionable aquí; necesita revisión manual del propietario.
- [ ] Confirmar atomicidad/idempotencia/concurrencia y Realtime reales. Bloqueado: SQL aprobado instalado y sesiones reales.
- [x] Comprobar las seis URLs privadas sin sesión: todas redirigen a /auth sin errores de página en la revisión actual; trabajador autenticado sigue pendiente de prueba real.

## Autenticación y usuarios
- [x] Incorporar acceso privado, correo/contraseña, nombre y cierre de sesión.
- [x] Incorporar administración de trabajadores y roles con validación en servidor y SQL propuesto.
- [x] Entregar inspección SQL, instalación manual, autorización por roles y pruebas con ROLLBACK.
- [x] Probar 28 reglas locales, acceso público y compilación; documentar límites.
- [ ] Inspeccionar esquema remoto y aprobar/instalar permisos; configurar Auth y variables de servidor en Vercel. Bloqueado: conexión externa no disponible aquí.
- [ ] Verificar inicio/cierre de sesión real, creación de trabajadores, roles y persistencia con cuentas autorizadas. Bloqueado: configuración e instalación manual anteriores.

- [x] Revisar código y esquema confirmado por el usuario; no hay acceso a la base externa desde este entorno.
- [x] Conectar consulta y formulario de Movimientos conservando diseño, filtros, navegación y estados de carga/error/reintento/vacío.
- [x] Preparar SQL atómico con acceso restringido y pruebas ROLLBACK, sin recrear tablas ni abrir escrituras anónimas.
- [x] Ejecutar 20 pruebas locales; verificar estados de conexión, navegación y formulario Inventario; compilación automática correcta. Documentar configuración/publicación.
- [ ] Ejecutar SQL y verificar persistencia real. Bloqueado: conexión externa no disponible, sin variables de Vercel ni sesión autorizada aquí.
## Historial y tiempo real
- [x] Búsqueda por nombre/código, filtros tipo y fechas combinables, limpiar, paginación 20, columnas motivo/observación.
- [x] Una suscripción Realtime (productos + movimientos) con recarga agrupada.
- [ ] Verificar contra la base real y activar Realtime en ambas tablas. Bloqueado: sin acceso a la base ni sesión aquí.
