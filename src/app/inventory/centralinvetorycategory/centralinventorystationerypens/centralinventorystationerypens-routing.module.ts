import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CentralinventorystationerypensComponent } from './centralinventorystationerypens.component';
// import { CentralinventorystationerypensissueComponent } from '../../Centralinventorystationerypensissue/centralinventorystationerypensissue.component';
import { CtrlinvrunbalComponent } from './ctrlinvrunbal/ctrlinvrunbal.component';

const routes: Routes = [
  {path:"", component:CentralinventorystationerypensComponent},
  // {path:"stationpenIssue", component:CentralinventorystationerypensissueComponent},
  {path:"ctrlInvRunBal", component:CtrlinvrunbalComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CentralinventorystationerypensRoutingModule { }
