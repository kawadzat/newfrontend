import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TaskReportsComponent } from './task-reports/task-reports.component';
import { TaskComponent } from './task/task.component';

const routes: Routes = 
  
[
 {
    path: '',
    component: TaskComponent,
  
  }]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TaskRoutingModule {}
