import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PersonalDetailsForm } from './personal-details-form';

describe('PersonalDetailsForm', () => {
  let component: PersonalDetailsForm;
  let fixture: ComponentFixture<PersonalDetailsForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonalDetailsForm],
    }).compileComponents();

    fixture = TestBed.createComponent(PersonalDetailsForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
