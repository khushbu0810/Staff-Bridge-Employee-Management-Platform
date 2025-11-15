import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminViewAttendance } from './admin-view-attendance';

describe('AdminViewAttendance', () => {
  let component: AdminViewAttendance;
  let fixture: ComponentFixture<AdminViewAttendance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminViewAttendance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminViewAttendance);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
