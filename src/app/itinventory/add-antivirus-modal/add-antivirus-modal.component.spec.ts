import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddAntivirusModalComponent } from './add-antivirus-modal.component';

describe('AddAntivirusModalComponent', () => {
  let component: AddAntivirusModalComponent;
  let fixture: ComponentFixture<AddAntivirusModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddAntivirusModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddAntivirusModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
