import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { StatisticsRoutingModule } from './statistics-routing.module';

import { SharedModule } from '../shared/shared.module';
import { StatisticsComponent } from './statistics.component';

import { TableModule } from 'primeng/table';
import { StatisticsService } from './statistics.service';
import { SearchAssetsComponent } from './search-assets/search-assets.component';
import { PaginatorModule } from 'primeng/paginator';

@NgModule({
  declarations: [StatisticsComponent, SearchAssetsComponent],
  imports: [CommonModule, StatisticsRoutingModule, SharedModule, TableModule, PaginatorModule],
  providers: [StatisticsService],
})
export class StatisticsModule {}
