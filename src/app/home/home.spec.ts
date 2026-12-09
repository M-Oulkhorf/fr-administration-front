import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';
import { ApiHelperService } from '../services/api-helper.service';

describe('Home', () => {
  it('affiche les compteurs et les associations récentes', async () => {
    const api = {
      get: vi.fn(async ({ endpoint }: { endpoint: string }) => {
        if (endpoint === '/users') return [{ id: 1 }, { id: 2 }];
        if (endpoint === '/associations') {
          return [
            { id: 1, name: 'Club', members: [] },
            { id: 2, name: 'Asso', members: [{}] },
          ];
        }
        if (endpoint === '/minutes') return [{ id: 1 }];
        return [];
      }),
    };

    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([]), { provide: ApiHelperService, useValue: api }],
    }).compileComponents();

    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();
    await vi.waitFor(() => expect(fixture.componentInstance.usersCount()).toBe(2));
    fixture.detectChanges();

    expect(fixture.componentInstance.associationsCount()).toBe(2);
    expect(fixture.componentInstance.minutesCount()).toBe(1);
    expect(fixture.componentInstance.recent()[0].name).toBe('Asso');   // identifiant le plus grand en premier
    expect(fixture.nativeElement.textContent).toContain('Tableau de bord');
  });
});