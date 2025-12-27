import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssettransferComponent } from './assettransfer.component';

describe('AssettransferComponent', () => {
  let component: AssettransferComponent;
  let fixture: ComponentFixture<AssettransferComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssettransferComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssettransferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
