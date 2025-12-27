import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChecksComponent } from './checks.component';


const routes: Routes = [{path:'', component:ChecksComponent},




];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CheckesRoutingModule { }
