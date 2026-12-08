import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { UserCreate } from './user-create';
import { ApiHelperService } from '../services/api-helper.service';

describe('UserCreate', () => {
  let fixture: ComponentFixture<UserCreate>;
  let component: UserCreate;
  let router: Router;
  const api = { post: vi.fn() };
  const value = { lastname: 'Doe', firstname: 'Jane', age: 30, password: 'secret' };

  beforeEach(async () => {
    api.post.mockReset().mockResolvedValue({ id: 42 });

    await TestBed.configureTestingModule({
      imports: [UserCreate],
      providers: [provideRouter([]), { provide: ApiHelperService, useValue: api }],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(UserCreate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("le formulaire est invalide tant qu'il est vide", () => {
    expect(component.form.invalid).toBe(true);
  });

  it('refuse un âge inférieur à 18', () => {
    component.form.setValue({ ...value, age: 17 });
    expect(component.form.controls.age.hasError('min')).toBe(true);
  });

  it('envoie le POST puis redirige vers la fiche', async () => {
    const navigate = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    component.form.setValue(value);
    component.submit();
    await vi.waitFor(() => expect(navigate).toHaveBeenCalledWith('/users/42'));
    expect(api.post).toHaveBeenCalledWith({ endpoint: '/users', data: value });
  });

  it("affiche une erreur si la création échoue", async () => {
    api.post.mockRejectedValue(new Error('500'));
    component.form.setValue(value);
    component.submit();
    await vi.waitFor(() => expect(component.error()).not.toBe(''));
  });
});
