import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { UserDetail } from './user-detail';
import { ApiHelperService } from '../services/api-helper.service';

describe('UserDetail', () => {
  const user = { id: 10, lastname: 'Admin', firstname: 'Test', age: 30 };

  async function setup(get: (arg: { endpoint: string }) => Promise<any>) {
    await TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'users/:id', component: UserDetail }]),
        { provide: ApiHelperService, useValue: { get: vi.fn(get) } },
      ],
    }).compileComponents();
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/users/10', UserDetail);
    return { harness, component };
  }

  it('affiche la fiche et les associations dont il est membre', async () => {
    const { harness, component } = await setup(async ({ endpoint }) => {
      if (endpoint === '/users/10') return user;
      if (endpoint === '/users/10/roles') return [{ idUser: 10, idAssociation: 1, name: 'President' }];
      if (endpoint === '/associations') {
        return [{ id: 1, name: 'Club', members: [] }, { id: 2, name: 'Autre', members: [] }];
      }
      if (endpoint === '/associations/1/members') return [user];
      if (endpoint === '/associations/2/members') return [];
      throw new Error('endpoint inattendu : ' + endpoint);
    });

    await vi.waitFor(() => expect(component.memberships().length).toBe(1));
    harness.detectChanges();

    const text = harness.routeNativeElement?.textContent ?? '';
    expect(text).toContain('Test Admin');
    expect(text).toContain('Club');
    expect(text).toContain('President');
    expect(text).not.toContain('Autre');
  });

  it('indique un utilisateur introuvable', async () => {
    const { harness, component } = await setup(async () => {
      throw new Error('404');
    });
    await vi.waitFor(() => expect(component.notFound()).toBe(true));
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('introuvable');
  });
});
