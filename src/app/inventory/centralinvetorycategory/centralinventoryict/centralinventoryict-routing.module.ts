import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CentralinventoryictComponent } from './centralinventoryict.component';
// import { CentralinventoryictissueComponent } from './Centralinventoryictissue/centralinventoryictissue.component';
import { CentralinvemtoryictbalancesComponent } from '../centralinvemtoryictbalances/centralinvemtoryictbalances.component';

const routes: Routes = [{path:'', component:CentralinventoryictComponent},
// {path:'centerictissue', component:CentralinventoryictissueComponent},
{ path: 'centerictbalances', component: CentralinvemtoryictbalancesComponent }



];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CentralinventoryictRoutingModule { }
