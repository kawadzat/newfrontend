import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ITAUDITRoutingModule } from './itaudit-routing.module';

import { SharedModule } from '../shared/shared.module';
import { ItauditComponent } from './itaudit.component';
import { AssertAuditComponent } from './assert-audit/assert-audit.component';
import { TableModule } from 'primeng/table';




@NgModule({
  declarations: [
    ItauditComponent,
    AssertAuditComponent,
    
  ],
  imports: [
    CommonModule,
    ITAUDITRoutingModule,
    SharedModule,
    TableModule 
  ]
})
export class ITAUDITModule { }
