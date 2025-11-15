import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminViewLeave } from './admin-view-leave';

describe('AdminViewLeave', () => {
  let component: AdminViewLeave;
  let fixture: ComponentFixture<AdminViewLeave>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminViewLeave]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminViewLeave);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
