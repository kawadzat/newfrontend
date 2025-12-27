import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CentralinventorystationerypensrunningbalancesComponent } from './centralinventorystationerypensrunningbalances.component';

describe('CentralinventorystationerypensrunningbalancesComponent', () => {
  let component: CentralinventorystationerypensrunningbalancesComponent;
  let fixture: ComponentFixture<CentralinventorystationerypensrunningbalancesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CentralinventorystationerypensrunningbalancesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CentralinventorystationerypensrunningbalancesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
