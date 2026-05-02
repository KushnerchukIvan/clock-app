import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GlobalTimeComponent } from './global-time-component';

describe('GlobalTimeComponent', () => {
  let component: GlobalTimeComponent;
  let fixture: ComponentFixture<GlobalTimeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GlobalTimeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GlobalTimeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
