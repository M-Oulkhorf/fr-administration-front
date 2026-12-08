import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Search } from './search';
import { ApiHelperService } from '../services/api-helper.service';

describe('Search', () => {
  let fixture: ComponentFixture<Search>;
  let component: Search;
  let router: Router;
  const api = { get: vi.fn() };

  beforeEach(async () => {
    api.get.mockReset();
    await TestBed.configureTestingModule({
      imports: [Search],
      providers: [provideRouter([]), { provide: ApiHelperService, useValue: api }],
    }).compileComponents();
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(Search);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("va sur la fiche quand l'id existe", async () => {
    api.get.mockResolvedValue({ id: 10 });
    const navigate = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    component.form.setValue({ type: 'users', id: 10 });
    await component.search();
    expect(api.get).toHaveBeenCalledWith({ endpoint: '/users/10' });
    expect(navigate).toHaveBeenCalledWith('/users/10');
  });

  it('affiche une erreur quand le backend répond 404', async () => {
    api.get.mockRejectedValue(new Error('404'));
    component.form.setValue({ type: 'associations', id: 99 });
    await component.search();
    expect(component.error()).toContain('99');
  });

  it('affiche une erreur quand la réponse est vide', async () => {
    api.get.mockResolvedValue(null);
    component.form.setValue({ type: 'users', id: 7 });
    await component.search();
    expect(component.error()).toContain('7');
  });
});
