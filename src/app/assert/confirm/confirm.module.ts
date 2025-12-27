import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';


import { ToastModule } from 'primeng/toast';
import { MessagesModule } from 'primeng/messages';
import { ConfirmationService, MessageService } from 'primeng/api';

import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

import { PaginatorModule } from 'primeng/paginator';

import { SharedModule } from "../../shared/shared.module";

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ButtonModule,
    PaginatorModule,
    InputTextModule,
    ToastModule,
    DropdownModule,
    TableModule,
    CommonModule,
    DialogModule,
    SharedModule,
 
  ]
})
export class ConfirmModule { }
