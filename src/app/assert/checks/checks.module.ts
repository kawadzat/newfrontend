import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ButtonModule } from 'primeng/button';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';

import { ToastModule } from 'primeng/toast';
import { MessagesModule } from 'primeng/messages';
import { ConfirmationService, MessageService } from 'primeng/api';

import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

import { PaginatorModule } from 'primeng/paginator';
import { ChecksComponent } from './checks.component';
import { SharedModule } from "../../shared/shared.module";
import { CheckesRoutingModule } from './checks-routing.module';

  @NgModule({
    declarations: [
        ChecksComponent
    ],
    providers: [MessageService, ConfirmationService],
    imports: [
        ButtonModule,
        PaginatorModule,
        InputTextModule,
        ToastModule,
        DropdownModule,
        TableModule,
        CommonModule,
        DialogModule,
        SharedModule,
        CheckesRoutingModule
    ]
})
export class ChecksModule { }
