import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserEditEmployee } from './user-edit-employee';

describe('UserEditEmployee', () => {
  let component: UserEditEmployee;
  let fixture: ComponentFixture<UserEditEmployee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserEditEmployee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserEditEmployee);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
