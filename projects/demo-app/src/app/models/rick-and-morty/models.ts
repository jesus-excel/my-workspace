export type ResourceType = 'characters' | 'episodes' | 'locations';

export type CharacterStatusFilter = 'Alive' | 'Dead' | 'unknown';

export interface NamedResourceLink {
  readonly name: string;
  readonly url: string;
}

export interface Character extends Record<string, unknown> {
  readonly id: number;
  readonly name: string;
  readonly status: 'Alive' | 'Dead' | 'unknown';
  readonly species: string;
  readonly type: string;
  readonly gender: string;
  readonly origin: NamedResourceLink;
  readonly location: NamedResourceLink;
  readonly image: string;
  readonly episode: readonly string[];
  readonly url: string;
  readonly created: string;
}

export interface Episode extends Record<string, unknown> {
  readonly id: number;
  readonly name: string;
  readonly air_date: string;
  readonly episode: string;
  readonly characters: readonly string[];
  readonly url: string;
  readonly created: string;
}

export interface Location extends Record<string, unknown> {
  readonly id: number;
  readonly name: string;
  readonly type: string;
  readonly dimension: string;
  readonly residents: readonly string[];
  readonly url: string;
  readonly created: string;
}

export type ExplorerRow = Character | Episode | Location;

export interface ApiPagedResponse<T> {
  readonly info: {
    readonly count: number;
    readonly pages: number;
    readonly next: string | null;
    readonly prev: string | null;
  };
  readonly results: readonly T[];
}
