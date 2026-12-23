import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import {
  ButtonComponent,
  CardComponent,
  SelectComponent,
  SelectOption,
  TableAction,
  TableComponent,
} from 'ui-lib';
import {
  Character,
  Episode,
  ExplorerRow,
  Location,
  ResourceType,
} from './models/rick-and-morty/models';
import { ResourceExplorerService } from './services/service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ButtonComponent, CardComponent, SelectComponent, TableComponent],
  templateUrl: './app./component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnInit {
  protected readonly explorer = inject(ResourceExplorerService);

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

  protected readonly lastTableAction = signal<TableAction<ExplorerRow> | null>(null);

  public ngOnInit(): void {
    this.explorer.fetchCurrentResource();
  }

  protected onResourceChange(option: SelectOption): void {
    this.explorer.selectResource(option.value as ResourceType);
  }

  protected onStatusChange(option: SelectOption): void {
    this.explorer.selectStatusFilter(option.value);
  }

  protected onTableAction(event: TableAction<ExplorerRow>): void {
    this.lastTableAction.set(event);

    if (event.action === 'view') {
      this.explorer.openDetailModal(event.row);
      return;
    }

    if (event.action === 'delete') {
      this.explorer.requestDeleteConfirmation(event.row);
    }
  }

  protected asCharacter(row: ExplorerRow): Character {
    return row as Character;
  }

  protected asEpisode(row: ExplorerRow): Episode {
    return row as Episode;
  }

  protected asLocation(row: ExplorerRow): Location {
    return row as Location;
  }
}
