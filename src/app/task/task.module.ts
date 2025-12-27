import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskComponent } from './task/task.component';
import { TaskRoutingModule } from './TaskRouting.module';
import { SharedModule } from '../shared/shared.module';
import { ButtonModule } from 'primeng/button';
import { PaginatorModule } from 'primeng/paginator';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { DropdownModule } from 'primeng/dropdown';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { CheckesRoutingModule } from 'src/app/assert/checks/checks-routing.module';
import { ToastrModule } from 'ngx-toastr';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { NgxSpinnerModule } from 'ngx-spinner';
import { TaskReportsComponent } from './task-reports/task-reports.component';

@NgModule({
  declarations: [TaskComponent,TaskReportsComponent],
  exports: [ToastModule],
  imports: [
    NgxSpinnerModule,
    CommonModule,
    TaskRoutingModule,
    SharedModule,
    CommonModule,
    ButtonModule,
    PaginatorModule,
    InputTextModule,
    ToastModule,
    //  NgxChartsModule,
    DropdownModule,
    MatSelectModule,
    MatFormFieldModule,
    TableModule,
    DialogModule,
    SharedModule,
    CheckesRoutingModule,
  ],
})
export class TaskModule {}
