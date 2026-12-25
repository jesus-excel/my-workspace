import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { catchError, finalize, of } from 'rxjs';
import { TableColumn } from 'ui-lib';
import {
  ApiPagedResponse,
  Character,
  CharacterStatusFilter,
  Episode,
  ExplorerRow,
  Location,
  ResourceType,
} from '../models/rick-and-morty/models';

const API_BASE = 'https://rickandmortyapi.com/api';
const API_ENDPOINTS: Record<ResourceType, string> = {
  characters: 'character',
  episodes: 'episode',
  locations: 'location',
};

@Injectable({ providedIn: 'root' })
export class ResourceExplorerService {
  private readonly http = inject(HttpClient);

  /** Recurso activo (por defecto `'characters'`). */
  public readonly resource = signal<ResourceType>('characters');

  /** Filtro de estado activo (`null` cuando está reseteado). */
  public readonly statusFilter = signal<CharacterStatusFilter | null>(null);

  /** Filas cargadas para la tabla. */
  public readonly rows = signal<readonly ExplorerRow[]>([]);

  /** Estado de carga de la petición HTTP. */
  public readonly loading = signal<boolean>(false);

  /** Mensaje de error si falla la petición. */
  public readonly error = signal<string | null>(null);

  /** Registro seleccionado para abrir el modal de detalle. */
  public readonly selectedRow = signal<ExplorerRow | null>(null);

  /** Registro pendiente de confirmación para eliminar. */
  public readonly pendingDeleteRow = signal<ExplorerRow | null>(null);

  /** Columnas dinámicas según el recurso activo. */
  public readonly columns = computed<readonly TableColumn[]>(() => {
    switch (this.resource()) {
      case 'characters':
        return [
          { key: 'name', header: 'Nombre' },
          { key: 'status', header: 'Estado' },
          { key: 'species', header: 'Especie' },
          { key: 'location', header: 'Ubicación' },
        ];
      case 'episodes':
        return [
          { key: 'episode', header: 'Código' },
          { key: 'name', header: 'Título' },
          { key: 'air_date', header: 'Emisión' },
        ];
      case 'locations':
        return [
          { key: 'name', header: 'Nombre' },
          { key: 'type', header: 'Tipo' },
          { key: 'dimension', header: 'Dimensión' },
        ];
    }
  });

  /** Cambia el recurso activo y reinicia el filtro de status. */
  public selectResource(nextResource: ResourceType): void {
    this.resource.set(nextResource);
    this.statusFilter.set(null);
    this.fetchCurrentResource();
  }

  /** Aplica o limpia el filtro de status dentro del recurso activo. */
  public selectStatusFilter(nextStatus: CharacterStatusFilter | null): void {
    this.statusFilter.set(nextStatus);
    this.fetchCurrentResource();
  }

  /** Ejecuta la petición HTTP correspondiente y actualiza signals de loading/error/rows. */
  public fetchCurrentResource(): void {
    const currentResource = this.resource();
    const currentStatus = this.statusFilter();

    this.loading.set(true);
    this.error.set(null);

    let params = new HttpParams();
    if (currentResource === 'characters' && currentStatus) {
      params = params.set('status', currentStatus);
    }

    const endpoint = `${API_BASE}/${API_ENDPOINTS[currentResource]}`;

    if (currentResource === 'characters') {
      this.http
        .get<ApiPagedResponse<Character>>(endpoint, { params })
        .pipe(
          catchError((err: HttpErrorResponse) => {
            if (err.status === 404 && currentStatus) {
              this.rows.set([]);
              return of(null);
            }
            this.error.set('No se pudieron cargar los personajes desde la API de Rick and Morty.');
            this.rows.set([]);
            return of(null);
          }),
          finalize(() => this.loading.set(false)),
        )
        .subscribe((res) => {
          if (res) {
            this.rows.set(res.results);
          }
        });
      return;
    }

    if (currentResource === 'episodes') {
      this.http
        .get<ApiPagedResponse<Episode>>(endpoint)
        .pipe(
          catchError(() => {
            this.error.set('No se pudieron cargar los episodios desde la API.');
            this.rows.set([]);
            return of(null);
          }),
          finalize(() => this.loading.set(false)),
        )
        .subscribe((res) => {
          if (res) {
            this.rows.set(res.results);
          }
        });
      return;
    }

    this.http
      .get<ApiPagedResponse<Location>>(endpoint)
      .pipe(
        catchError(() => {
          this.error.set('No se pudieron cargar las ubicaciones desde la API.');
          this.rows.set([]);
          return of(null);
        }),
        finalize(() => this.loading.set(false)),
      )
      .subscribe((res) => {
        if (res) {
          this.rows.set(res.results);
        }
      });
  }

  public openDetailModal(row: ExplorerRow): void {
    this.selectedRow.set(row);
  }

  public closeDetailModal(): void {
    this.selectedRow.set(null);
  }

  public requestDeleteConfirmation(row: ExplorerRow): void {
    this.pendingDeleteRow.set(row);
  }

  public cancelDelete(): void {
    this.pendingDeleteRow.set(null);
  }

  public confirmDelete(): void {
    const target = this.pendingDeleteRow();
    if (!target) {
      return;
    }
    this.rows.update((list) => list.filter((item) => item.id !== target.id));
    this.pendingDeleteRow.set(null);
  }
}