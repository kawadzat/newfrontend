import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssetsRegisterComponent } from './assets-register.component';

describe('AssetsRegisterComponent', () => {
  let component: AssetsRegisterComponent;
  let fixture: ComponentFixture<AssetsRegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssetsRegisterComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssetsRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
