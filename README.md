# UI Component Library and Resource Explorer

Workspace Angular con una librería standalone reutilizable (`ui-lib`) y una demo que explora Characters, Episodes y Locations desde la Rick and Morty API.

## Requisitos

- Node.js compatible con Angular CLI del workspace y npm.
- Angular 22 en este workspace (cumple el requisito Angular 17+).
- Tailwind CSS 3.4.
- Acceso de red a `https://rickandmortyapi.com/api` para cargar registros.

## Instalación y ejecución

```bash
npm install
npm start
```

`npm start` compila primero `ui-lib` y luego ejecuta la demo en `http://localhost:4200/`. Para iniciar manualmente, el orden importa porque la demo importa el paquete generado en `dist/ui-lib`:

```bash
npx ng build ui-lib
npx ng serve demo-app
```

## Build y pruebas

```bash
npm run build
npm test
```

`npm run build` compila ambos proyectos en orden. Las pruebas usan Vitest a través del Angular CLI.

## Arquitectura

- `projects/ui-lib`: Button, Card, Select y Table. Los componentes son standalone, usan `OnPush` y Signals API, y se exportan desde `projects/ui-lib/src/public-api.ts`.
- `projects/demo-app`: explorer Angular. `ResourceExplorerService` concentra el estado del flujo con signals y hace las peticiones HTTP; la UI no llama a la API directamente.
- `projects/demo-app/src/app/models/rick-and-morty/models.ts`: contratos tipados para Character, Episode, Location y respuestas paginadas.
- `tailwind.config.js`: incluye los templates de la demo y la librería; las dependencias usan Tailwind CSS v3.

El filtro `status` aplica a Characters, que es el recurso de la API que soporta ese parámetro. Al cambiar de recurso se limpia el filtro. Los errores 404 por una combinación sin resultados se muestran como estado vacío; otros errores se muestran en la tabla. El borrado es local y requiere confirmación, ya que la API pública no ofrece eliminación de registros.

## API de componentes

### `ui-button`

| Entrada | Tipo | Predeterminado |
| --- | --- | --- |
| `label` | `string` | `''` |
| `variant` | `'primary' \| 'secondary' \| 'danger'` | `'primary'` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `disabled` | `boolean` | `false` |
| `loading` | `boolean` | `false` |

Output: `clicked: void`; no emite mientras está deshabilitado o cargando.

```html
<ui-button label="Guardar" variant="primary" size="md" (clicked)="save()" />
```

### `ui-card`

| Entrada | Tipo | Predeterminado |
| --- | --- | --- |
| `title` | `string` | `''` |
| `subtitle` | `string \| null` | `null` |
| `elevation` | `'flat' \| 'raised' \| 'outlined'` | `'outlined'` |

Output: `headerClicked: void`. El body proyecta contenido arbitrario con `ng-content`.

```html
<ui-card title="Resumen" subtitle="Datos del recurso" elevation="raised">
	<p>Contenido proyectado</p>
</ui-card>
```

### `ui-select`

| Entrada | Tipo | Predeterminado |
| --- | --- | --- |
| `options` | `readonly SelectOption[]` (`{ label: string; value: string }`) | `[]` |
| `label` | `string` | `''` |
| `controlId` | `string` | `''` |
| `placeholder` | `string` | `'Seleccionar...'` |
| `loading` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |
| `value` (modelo) | `string \| null` | `null` |

Output: `selectionChange: SelectOption`; el modelo también expone `valueChange` para notificar el valor, incluido `null` al volver al placeholder.

```html
<ui-select
	label="Estado"
	controlId="status"
	[options]="statusOptions"
	[(value)]="selectedStatus"
	(selectionChange)="onStatusSelected($event)"
/>
```

### `ui-table<T>`

`T` debe ser un objeto indexable (`Record<string, unknown>`); la librería no conoce el dominio de los registros.

| Entrada | Tipo | Predeterminado |
| --- | --- | --- |
| `columns` | `readonly TableColumn[]` (`{ key: string; header: string }`) | `[]` |
| `rows` | `readonly T[]` | `[]` |
| `loading` | `boolean` | `false` |
| `emptyMessage` | `string` | `'No hay registros para mostrar.'` |
| `errorMessage` | `string \| null` | `null` |

Output: `actionTriggered: TableAction<T>`, donde `TableAction<T>` es `{ action: 'view' | 'delete'; row: T }`.

```html
<ui-table
	[columns]="columns"
	[rows]="rows"
	[loading]="loading"
	[errorMessage]="error"
	(actionTriggered)="onAction($event)"
/>
```

## Decisiones de diseño

- Los componentes no dependen de bibliotecas UI externas y usan Signals API, `OnPush` y tipos estrictos.
- El servicio del explorer es dueño del estado de recurso, filtro, filas y estados de petición.
- Los diálogos nativos gestionan la modalidad, el foco y el cierre con Escape; el detalle serializa todos los campos recibidos de la API.
- La tabla permanece genérica y solo emite acciones; el padre decide cómo interpretarlas.
- Las acciones de borrado se confirman y actualizan únicamente el estado local.

## Convención de commits

Usar commits pequeños con Conventional Commits, por ejemplo `feat: add ui-select model binding` o `docs: document explorer and component APIs`.
