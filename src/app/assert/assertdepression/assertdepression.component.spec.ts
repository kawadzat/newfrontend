import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssertdepressionComponent } from './assertdepression.component';

describe('AssertdepressionComponent', () => {
  let component: AssertdepressionComponent;
  let fixture: ComponentFixture<AssertdepressionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssertdepressionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssertdepressionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
