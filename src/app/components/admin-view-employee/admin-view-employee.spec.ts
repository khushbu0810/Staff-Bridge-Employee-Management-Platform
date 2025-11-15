import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminViewEmployee } from './admin-view-employee';

describe('AdminViewEmployee', () => {
  let component: AdminViewEmployee;
  let fixture: ComponentFixture<AdminViewEmployee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminViewEmployee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminViewEmployee);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
