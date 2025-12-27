import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

import { CardModule } from 'primeng/card';
import { MenuModule } from 'primeng/menu';
import { StepsModule } from 'primeng/steps';
import { TagModule } from 'primeng/tag';

import { CommonModule } from '@angular/common';
import { ExtractArrayValue } from '../pipes/extractvalue.pipe';
import { AppComponent } from '../app.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { InputTextModule } from 'primeng/inputtext';
import { CalendarModule } from 'primeng/calendar';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { DialogModule } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';

@NgModule({
  declarations: [ExtractArrayValue, SidebarComponent],
  imports: [
    RouterModule, 
    CommonModule, 
    FormsModule, 
    ReactiveFormsModule,
    InputTextModule,
    CalendarModule,
    ButtonModule,
    TableModule,
    ToastModule,
    DialogModule,
    DropdownModule,
    TagModule,
    MatSelectModule,
    MatFormFieldModule
  ],
  exports: [
    RouterModule, 
    CommonModule, 
    FormsModule, 
    ReactiveFormsModule,
    SidebarComponent,
    InputTextModule,
    CalendarModule,
    ButtonModule,
    TableModule,
    ToastModule,
    DialogModule,
    DropdownModule,
    TagModule,
    MatSelectModule,
    MatFormFieldModule
  ],
})
export class SharedModule {


}
