import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserViewAttendance } from './user-view-attendance';

describe('UserViewAttendance', () => {
  let component: UserViewAttendance;
  let fixture: ComponentFixture<UserViewAttendance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserViewAttendance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserViewAttendance);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
