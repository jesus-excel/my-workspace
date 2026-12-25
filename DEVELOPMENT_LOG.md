# Bitácora de desarrollo

## 2026-12-24

### Decisiones y retos

- Se revisó el workspace frente a la prueba técnica. La integración con la Rick and Morty API ya existía; se mantuvo el servicio como dueño del estado y las llamadas HTTP.
- La prueba en navegador encontró que el servicio estaba llamando rutas plurales (`/characters`, `/episodes`, `/locations`), que respondían 404. Se agregó un mapeo a los endpoints singulares oficiales (`/character`, `/episode`, `/location`) y se verificaron respuestas 200 en los tres recursos.
- El filtro del Select actualizaba su modelo al volver al placeholder, pero la demo solo reaccionaba a `selectionChange`. Se conectó el modelo nullable para que limpiar el filtro lance una petición sin `status`, y se tipó el estado con `CharacterStatusFilter | null`.
- Se activaron `strict` y `strictTemplates`; ambos builds completaron sin errores después de corregir el valor de reinicio del filtro.
- La prueba inicial esperaba el título placeholder de Angular. Se actualizó a la pantalla real y se añadieron pruebas para el Select y para filtro, cambio de recurso y error HTTP.
- El modal custom no proporcionaba el comportamiento nativo de foco y Escape. Se migró a `<dialog>` y se protegió su apertura durante SSR.
- La API devuelve campos anidados y listas de URLs. El detalle ahora presenta todas las propiedades del registro, serializando valores compuestos sin introducir `any`.
- Los scripts de inicio y build compilan `ui-lib` antes de la demo, porque el alias del paquete apunta al artefacto `dist/ui-lib`.

### Uso de herramientas de IA

**Prompt utilizado:** “¡Gracias por ese gran informe! Por favor, completa todo lo que haga falta, y lo comentas en un archivo `INFORME.md`.” El contexto incluyó la prueba técnica adjunta y el diagnóstico de los pendientes.

**Qué se aceptó y por qué:** Se incorporaron las correcciones de tipado estricto, el enlace del modelo nullable del Select, el uso de diálogos nativos, la visualización completa de campos, pruebas enfocadas, documentación de API e instrucciones de ejecución. Cada cambio se contrastó con el código local y se validó con builds o pruebas.

**Qué se modificó o rechazó:** No se aceptaron casts como solución al tipado; se prefirieron guardas de tipos y una unión nullable. No se añadió eliminación remota porque la API pública no expone esa operación y la prueba permite resolverla localmente. No se añadieron dependencias de componentes UI ni se hicieron commits o publicaciones remotas.

### Verificación

- `npx ng build ui-lib && npx ng build demo-app`
- `npx ng test demo-app --watch=false`
- `npx ng test ui-lib --watch=false`
- Smoke test en navegador: carga de 20 personajes, cambio a Episodes/Locations, filtro y reset de status, detalle con 12 campos, cierre y confirmación/cancelación de borrado.