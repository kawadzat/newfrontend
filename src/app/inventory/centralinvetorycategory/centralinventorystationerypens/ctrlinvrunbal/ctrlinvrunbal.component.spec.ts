import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CtrlinvrunbalComponent } from './ctrlinvrunbal.component';

describe('CtrlinvrunbalComponent', () => {
  let component: CtrlinvrunbalComponent;
  let fixture: ComponentFixture<CtrlinvrunbalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CtrlinvrunbalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CtrlinvrunbalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
