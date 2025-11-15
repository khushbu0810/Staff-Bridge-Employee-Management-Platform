import { ComponentFixture, TestBed } from '@angular/core/testing';

import { USerSideBar } from './user-side-bar';

describe('USerSideBar', () => {
  let component: USerSideBar;
  let fixture: ComponentFixture<USerSideBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [USerSideBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(USerSideBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
