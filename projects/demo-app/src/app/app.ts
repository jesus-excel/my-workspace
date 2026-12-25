import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnInit,
  PLATFORM_ID,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  ButtonComponent,
  CardComponent,
  SelectComponent,
  SelectOption,
  TableAction,
  TableComponent,
} from 'ui-lib';
import { ExplorerRow, ResourceType } from './models/rick-and-morty/models';
import { ResourceExplorerService } from './services/service';

interface DetailField {
  readonly key: string;
  readonly label: string;
  readonly value: string;
  readonly items?: readonly string[];
}

function isResourceType(value: string): value is ResourceType {
  return value === 'characters' || value === 'episodes' || value === 'locations';
}

function isStringArray(value: unknown): value is readonly string[] {
  return Array.isArray(value) && value.every((item: unknown) => typeof item === 'string');
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ButtonComponent, CardComponent, SelectComponent, TableComponent],
  templateUrl: './app./component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnInit {
  protected readonly explorer = inject(ResourceExplorerService);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly detailDialog = viewChild<ElementRef<HTMLDialogElement>>('detailDialog');
  protected readonly deleteDialog = viewChild<ElementRef<HTMLDialogElement>>('deleteDialog');

  protected readonly resourceOptions: readonly SelectOption[] = [
    { label: 'Characters', value: 'characters' },
    { label: 'Episodes', value: 'episodes' },
    { label: 'Locations', value: 'locations' },
  ];

  protected readonly statusOptions: readonly SelectOption[] = [
    { label: 'Alive', value: 'Alive' },
    { label: 'Dead', value: 'Dead' },
    { label: 'unknown', value: 'unknown' },
  ];

  public constructor() {
    effect(() => this.openModal(this.detailDialog()?.nativeElement));
    effect(() => this.openModal(this.deleteDialog()?.nativeElement));
  }

  /** Carga los primeros personajes al abrir la aplicación. */
  public ngOnInit(): void {
    this.explorer.fetchCurrentResource();
  }

  protected onResourceChange(option: SelectOption): void {
    if (isResourceType(option.value)) {
      this.explorer.selectResource(option.value);
    }
  }

  protected onStatusValueChange(value: string | null): void {
    if (value === null || value === 'Alive' || value === 'Dead' || value === 'unknown') {
      this.explorer.selectStatusFilter(value);
    }
  }

  protected onTableAction(event: TableAction<ExplorerRow>): void {
    if (event.action === 'view') {
      this.explorer.openDetailModal(event.row);
      return;
    }

    if (event.action === 'delete') {
      this.explorer.requestDeleteConfirmation(event.row);
    }
  }

  protected getDetailFields(row: ExplorerRow): readonly DetailField[] {
    return Object.entries(row).map(([key, value]) => {
      if (isStringArray(value)) {
        return {
          key,
          label: key.replaceAll('_', ' '),
          value: `${value.length} elementos`,
          items: value,
        };
      }

      const formattedValue =
        value && typeof value === 'object'
          ? Object.entries(value)
              .map(([nestedKey, nestedValue]) => `${nestedKey}: ${String(nestedValue)}`)
              .join('\n')
          : value === null || value === undefined || value === ''
            ? 'N/A'
            : String(value);

      return {
        key,
        label: key.replaceAll('_', ' '),
        value: formattedValue,
      };
    });
  }

  protected getCharacterImage(row: ExplorerRow): string | null {
    return 'image' in row && typeof row['image'] === 'string' ? row['image'] : null;
  }

  private openModal(dialog: HTMLDialogElement | undefined): void {
    if (
      dialog &&
      isPlatformBrowser(this.platformId) &&
      typeof dialog.showModal === 'function' &&
      !dialog.open
    ) {
      dialog.showModal();
    }
  }
}
