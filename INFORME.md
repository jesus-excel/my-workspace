# Informe de cumplimiento

**Fecha:** 2026-12-24  
**Resultado:** los pendientes identificados en el diagnóstico se implementaron. La librería y la demo compilan en modo estricto, y las pruebas de ambos proyectos pasan.

## Cambios completados

- Se habilitaron `strict: true` y `strictTemplates: true` en [tsconfig.json](tsconfig.json).
- Se corrigió el filtro nullable: limpiar el Select vuelve a consultar Characters sin parámetro `status`; cambiar de recurso también limpia el filtro.
- Se corrigió la causa del 404 en vivo: los identificadores internos plurales ahora se traducen a los endpoints singulares que exige la API (`character`, `episode`, `location`).
- El detalle presenta todos los campos que devuelve cada recurso, incluyendo valores compuestos. El modal de detalle y la confirmación usan `<dialog>` nativo y pueden cerrarse con Escape.
- Se mejoró la accesibilidad de Select, Card y Table: etiqueta asociada, encabezado activable por teclado, nombres contextuales de acciones, caption y encabezados de columna semánticos.
- Se completó el JSDoc de inputs, outputs y métodos públicos de los componentes.
- Se sustituyó el README generado por documentación de arquitectura, instalación, comandos, API y ejemplos. Se añadió [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md) con decisiones, retos y transparencia sobre el uso de IA.
- Los scripts `start` y `build` compilan primero la librería; se retiró el template placeholder que no se utilizaba.
- Se actualizaron las pruebas del título y se añadieron pruebas para el Select y `ResourceExplorerService`.

## Verificación

- `npx ng build ui-lib && npx ng build demo-app`: correcto.
- `npx ng test demo-app --watch=false`: 2 archivos, 5 pruebas aprobadas.
- `npx ng test ui-lib --watch=false`: 1 archivo, 4 pruebas aprobadas.

Las pruebas del servicio usan `HttpTestingController`; verifican el parámetro de status, su limpieza, el reinicio al cambiar de recurso y el manejo de error. No se hizo una grabación ni una revisión manual completa del flujo en navegador.

Smoke test en navegador: la carga inicial mostró 20 personajes; Episodes y Locations cargaron 5 filas cada uno; los endpoints de Characters con y sin status respondieron 200. El detalle mostró 12 campos, el botón Cerrar cerró el diálogo y Cancelar/Confirmar conservaron/eliminaron una fila localmente. No se completó una auditoría manual integral de accesibilidad/teclado.

## Entregables fuera del código

- Publicar el repositorio y compartir el enlace de GitHub.
- Grabar y compartir el video explicativo solicitado.
- Crear commits convencionales. No se realizaron commits automáticamente.

Storybook, publicación del paquete y despliegue son deseables, no obligatorios, y quedan fuera de esta entrega.