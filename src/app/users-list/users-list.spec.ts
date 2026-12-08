import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { UsersList } from './users-list';
import { ApiHelperService } from '../services/api-helper.service';

describe('UsersList', () => {
  let fixture: ComponentFixture<UsersList>;
  const api = {
    get: vi.fn(),
    delete: vi.fn(),
  };

  beforeEach(async () => {
    api.get.mockReset().mockResolvedValue([
      { id: 1, lastname: 'Doe', firstname: 'John', age: 23 },
      { id: 2, lastname: 'Doe', firstname: 'Jane', age: 32 },
    ]);
    api.delete.mockReset().mockResolvedValue(true);

    await TestBed.configureTestingModule({
      imports: [UsersList],
      providers: [provideRouter([]), { provide: ApiHelperService, useValue: api }],
    }).compileComponents();

    fixture = TestBed.createComponent(UsersList);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('affiche une ligne par utilisateur', () => {
    const rows = fixture.nativeElement.querySelectorAll('tr[mat-row]');
    expect(rows.length).toBe(2);
    expect(fixture.nativeElement.textContent).toContain('Jane');
  });

  it("supprime l'utilisateur après confirmation puis recharge la liste", async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    fixture.componentInstance.delete({ id: 1, lastname: 'Doe', firstname: 'John', age: 23 });
    await vi.waitFor(() => expect(api.delete).toHaveBeenCalledWith({ endpoint: '/users/1' }));
    await vi.waitFor(() => expect(api.get).toHaveBeenCalledTimes(2));
  });

  it("ne supprime rien si l'utilisateur annule", () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false);
    fixture.componentInstance.delete({ id: 1, lastname: 'Doe', firstname: 'John', age: 23 });
    expect(api.delete).not.toHaveBeenCalled();
  });
});
