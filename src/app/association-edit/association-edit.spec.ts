import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AssociationEdit } from './association-edit';

describe('AssociationEdit', () => {
  let component: AssociationEdit;
  let fixture: ComponentFixture<AssociationEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssociationEdit],
    }).compileComponents();

    fixture = TestBed.createComponent(AssociationEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
