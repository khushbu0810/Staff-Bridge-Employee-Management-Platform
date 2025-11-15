import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminViewTask } from './admin-view-task';

describe('AdminViewTask', () => {
  let component: AdminViewTask;
  let fixture: ComponentFixture<AdminViewTask>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminViewTask]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminViewTask);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
