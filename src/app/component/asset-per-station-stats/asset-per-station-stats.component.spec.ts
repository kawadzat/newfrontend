import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssetPerStationStatsComponent } from './asset-per-station-stats.component';

describe('AssetPerStationStatsComponent', () => {
  let component: AssetPerStationStatsComponent;
  let fixture: ComponentFixture<AssetPerStationStatsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssetPerStationStatsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssetPerStationStatsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
