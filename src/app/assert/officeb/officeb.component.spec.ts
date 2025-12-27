import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficebComponent } from './officeb.component';

describe('OfficebComponent', () => {
  let component: OfficebComponent;
  let fixture: ComponentFixture<OfficebComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OfficebComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OfficebComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
