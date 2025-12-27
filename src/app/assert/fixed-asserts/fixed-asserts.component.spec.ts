import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FixedAssertsComponent } from './fixed-asserts.component';

describe('FixedAssertsComponent', () => {
  let component: FixedAssertsComponent;
  let fixture: ComponentFixture<FixedAssertsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FixedAssertsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FixedAssertsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
