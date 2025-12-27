import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExternaltransferComponent } from './externaltransfer.component';

describe('ExternaltransferComponent', () => {
  let component: ExternaltransferComponent;
  let fixture: ComponentFixture<ExternaltransferComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExternaltransferComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExternaltransferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
