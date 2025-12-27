import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CentralinvemtoryictbalancesComponent } from './centralinvemtoryictbalances.component';

describe('CentralinvemtoryictbalancesComponent', () => {
  let component: CentralinvemtoryictbalancesComponent;
  let fixture: ComponentFixture<CentralinvemtoryictbalancesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CentralinvemtoryictbalancesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CentralinvemtoryictbalancesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
