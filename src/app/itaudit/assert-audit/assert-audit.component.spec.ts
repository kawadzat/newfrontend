
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssertAuditComponent } from './assert-audit.component';

describe('AssertAuditComponent', () => {
  let component: AssertAuditComponent;
  let fixture: ComponentFixture<AssertAuditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssertAuditComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssertAuditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
