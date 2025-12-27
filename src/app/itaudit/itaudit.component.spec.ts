import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItauditComponent } from './itaudit.component';

describe('ItauditComponent', () => {
  let component: ItauditComponent;
  let fixture: ComponentFixture<ItauditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ItauditComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItauditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
