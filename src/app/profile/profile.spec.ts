import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Profile } from './profile';
import { ApiHelperService } from '../services/api-helper.service';
import { TokenStorageService } from '../services/token-storage.service';

describe('Profile', () => {
  let fixture: ComponentFixture<Profile>;
  let component: Profile;
  const api = { get: vi.fn(), put: vi.fn() };

  beforeEach(async () => {
    localStorage.clear();
    api.get.mockReset().mockResolvedValue({ id: 10, lastname: 'Admin', firstname: 'Test', age: 30 });
    api.put.mockReset().mockResolvedValue({});

    await TestBed.configureTestingModule({
      imports: [Profile],
      providers: [{ provide: ApiHelperService, useValue: api }],
    }).compileComponents();

    TestBed.inject(TokenStorageService).save('abc', '10');   // l'id de l'utilisateur connecté
    fixture = TestBed.createComponent(Profile);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await vi.waitFor(() => expect(component.form.controls.lastname.value).toBe('Admin'));
  });

  afterEach(() => localStorage.clear());   // ne pas laisser une session aux autres tests

  it("charge le profil de l'utilisateur connecté", () => {
    expect(api.get).toHaveBeenCalledWith({ endpoint: '/users/10' });
    expect(component.form.controls.firstname.value).toBe('Test');
  });

  it("n'envoie le mot de passe que s'il est saisi", async () => {
    component.form.patchValue({ lastname: 'Nouveau' });
    await component.save();
    expect(api.put).toHaveBeenCalledWith({
      endpoint: '/users/10',
      data: { lastname: 'Nouveau', firstname: 'Test' },
    });

    component.form.patchValue({ password: 'secret' });
    await component.save();
    expect(api.put).toHaveBeenLastCalledWith({
      endpoint: '/users/10',
      data: { lastname: 'Nouveau', firstname: 'Test', password: 'secret' },
    });
    expect(component.message()).toBe('Profil mis à jour.');
  });
});
