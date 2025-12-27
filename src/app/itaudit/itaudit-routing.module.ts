import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ItauditComponent } from './itaudit.component';
import { AssertAuditComponent } from './assert-audit/assert-audit.component';


const routes: Routes = [{path:'', component:ItauditComponent},
{path:'assertaudit', component:AssertAuditComponent},
];



@NgModule({
  declarations: [],
  imports: [RouterModule.forChild(routes)],
  
})
export class ITAUDITRoutingModule { }
