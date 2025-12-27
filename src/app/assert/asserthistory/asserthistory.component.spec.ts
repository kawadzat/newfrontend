import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsserthistoryComponent } from './asserthistory.component';

describe('AsserthistoryComponent', () => {
  let component: AsserthistoryComponent;
  let fixture: ComponentFixture<AsserthistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AsserthistoryComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsserthistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
