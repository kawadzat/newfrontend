import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AssertComponent } from './assert.component';
import { AssettransferComponent } from './assettransfer/assettransfer.component';
import { AssetsRegisterComponent } from './assets-register/assets-register.component';

const routes: Routes = [
  {
    path: '',
    component: AssertComponent,
    children: [
      { path: 'assettransfer', component: AssettransferComponent },
      { path: 'assetregister', component: AssetsRegisterComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AssertRoutingModule {}
