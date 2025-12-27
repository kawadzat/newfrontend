import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CentralinventorystationeryComponent } from '../centralinventorystationery/centralinventorystationery.component';
import { CentralinventorydetergentsandcleaningmaterialComponent } from '../centralinventorydetergentsandcleaningmaterial/centralinventorydetergentsandcleaningmaterial.component';
import { CentralinventoryconsumablesComponent } from './centralinventoryconsumables/centralinventoryconsumables.component';
import { CentralinventoryteasandprovisionsComponent } from '../centralinventoryteasandprovisions/centralinventoryteasandprovisions.component';
import { CentralinventorysecurityitemsComponent } from '../centralinventorysecurityitems/centralinventorysecurityitems.component';
import { CentralinvetorycategoryComponent } from './centralinvetorycategory.component';
import { CentralinvemtoryictbalancesComponent } from './centralinvemtoryictbalances/centralinvemtoryictbalances.component';
import { CentralinventorystationerypensrunningbalancesComponent } from './centralinventorystationerypensrunningbalances/centralinventorystationerypensrunningbalances.component';

const routes: Routes = [

  { path: 'centralinventoryict',  loadChildren: () => import('./centralinventoryict/centralinventoryict.module').then(m => m.CentralinventoryictModule)},
  { path: 'centralinventorystationerypens',  loadChildren: () => import('./centralinventorystationerypens/centralinventorystationerypens.module').then(m => m.CentralinventorystationerypensModule)},

  {
    path: 'centralinventorystationery',
    component: CentralinventorystationeryComponent,
  },
  {
    path: ' ',
    component: CentralinvemtoryictbalancesComponent,
  },




  {
    path: '',
    component: CentralinventorydetergentsandcleaningmaterialComponent,
  },
  {
    path: 'centralinventoryconsumables',
    component: CentralinventoryconsumablesComponent,
  },
  {
    path: 'centralinventoryteasandprovisions',
    component: CentralinventoryteasandprovisionsComponent,
  },

{
  path: 'ctconsumables',
  component: CentralinventoryconsumablesComponent,
},





  {
    path: 'pensbala',
    component:  CentralinventorystationerypensrunningbalancesComponent,
  },
  // you if want add new path url have / need add patchmatch full after add need to pass the url
 

  {
    path: 'centralinventorysecurityitems',
    component: CentralinventorysecurityitemsComponent,
  },
  { path: '', component: CentralinvetorycategoryComponent },
];
// you need define here route
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CentralinvetorycategoryRoutingModule {}
