import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AssociationCreate } from './association-create';

describe('AssociationCreate', () => {
  let component: AssociationCreate;
  let fixture: ComponentFixture<AssociationCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssociationCreate],
    }).compileComponents();

    fixture = TestBed.createComponent(AssociationCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
