import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MasterregisterComponent } from './masterregister.component';

describe('MasterregisterComponent', () => {
  let component: MasterregisterComponent;
  let fixture: ComponentFixture<MasterregisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MasterregisterComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MasterregisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
