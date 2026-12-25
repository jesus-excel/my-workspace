import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ResourceExplorerService } from './service';

const API_BASE = 'https://rickandmortyapi.com/api';

describe('ResourceExplorerService', () => {
  let service: ResourceExplorerService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ResourceExplorerService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('loads characters with the selected status and clears the filter on request', () => {
    service.selectStatusFilter('Alive');
    const filteredRequest = httpTesting.expectOne(
      (request) => request.url === `${API_BASE}/character` && request.params.get('status') === 'Alive',
    );
    filteredRequest.flush({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    });

    service.selectStatusFilter(null);
    const unfilteredRequest = httpTesting.expectOne(
      (request) => request.url === `${API_BASE}/character` && !request.params.has('status'),
    );
    unfilteredRequest.flush({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    });

    expect(service.statusFilter()).toBeNull();
    expect(service.error()).toBeNull();
  });

  it('resets status when switching resources', () => {
    service.selectStatusFilter('Dead');
    httpTesting.expectOne((request) => request.params.get('status') === 'Dead').flush({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    });

    service.selectResource('episodes');
    const request = httpTesting.expectOne(`${API_BASE}/episode`);
    request.flush({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    });

    expect(service.resource()).toBe('episodes');
    expect(service.statusFilter()).toBeNull();
  });

  it('exposes a clear error and ends loading after a failed request', () => {
    service.fetchCurrentResource();
    httpTesting.expectOne(`${API_BASE}/character`).flush('Server error', {
      status: 500,
      statusText: 'Server error',
    });

    expect(service.loading()).toBe(false);
    expect(service.error()).toContain('No se pudieron cargar los personajes');
    expect(service.rows()).toEqual([]);
  });
});