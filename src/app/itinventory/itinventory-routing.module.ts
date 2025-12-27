import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


import { AuthenticationGuard } from '../guard/authentication.guard';

import { LaptopComponent } from './laptop/laptop.component';
import { AntivirusComponent } from './antivirus/antivirus.component';
import { MaintenanceComponent } from './maintenance/maintenance.component';
import { PendingAcknowledgementComponent } from './pending-acknowledgement/pending-acknowledgement.component';
import { LaptopPendingAcknowledgementComponent } from './laptop-pending-acknowledgment/laptop-pending-acknowledgment.component';
import { LicenseComponent } from './license/license.component';
import { SSLCertificateComponent } from './sslcertificate/sslcertificate.component';
import { LinesComponent } from './lines/lines.component';


const routes: Routes = [
  {
    path: 'laptop',
    component: LaptopComponent,
    canActivate: [AuthenticationGuard]
  },
  
  {
    path: 'laptops',
    component: LaptopComponent,
    canActivate: [AuthenticationGuard]
  },

 
  

  {
    path: 'Antivirus',
    component: AntivirusComponent,
    canActivate: [AuthenticationGuard]
  },

  {
    path: 'Maintenance',
    component: MaintenanceComponent,
    canActivate: [AuthenticationGuard]
  },

  {
    path: 'Pending_Acknowlegdment',
    component: PendingAcknowledgementComponent,
    canActivate: [AuthenticationGuard]
  },

  {
    path: 'laptop-pending-acknowledgment',
    component: LaptopPendingAcknowledgementComponent,
    canActivate: [AuthenticationGuard]
  },

  {
    path: 'Licence',
    component: LicenseComponent,
    canActivate: [AuthenticationGuard]
  },

  {
    path: 'SSLCertificate',
    component: SSLCertificateComponent,
    canActivate: [AuthenticationGuard]
  },

  {
    path: 'Lines',
    component: LinesComponent,
    canActivate: [AuthenticationGuard]
  },
  {
    path: 'lines',
    component: LinesComponent,
    canActivate: [AuthenticationGuard]
  },
  {
    path: 'test-lines',
    component: LinesComponent,
    canActivate: [AuthenticationGuard]
  },

  {
    path: '',
    redirectTo: 'laptops',
    pathMatch: 'full'
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ItinventoryRoutingModule { } 