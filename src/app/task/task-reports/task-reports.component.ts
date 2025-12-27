import { AfterViewInit, Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { MessageService } from 'primeng/api';
import { AssertService } from 'src/app/service/assert.service';
import { UserService } from 'src/app/service/user.service';
import { TaskService } from '../task.service';
import { Router } from '@angular/router';
import { Chart } from 'chart.js';

@Component({
  selector: 'app-task-reports',
  templateUrl: './task-reports.component.html',
  styleUrls: ['./task-reports.component.css']
})
export class TaskReportsComponent implements  OnInit {
  taskreports: any = [];
  userNames: any;
  completedCount: any;
  inprogressCount: any;
  pendingCount: any;
  constructor(
    private spinner: NgxSpinnerService,
    private fb: FormBuilder,
    private router: Router,

    private messageService: MessageService,
    private assertService: AssertService,
    private taskService: TaskService,
    private userService: UserService
  ) {
  }

  goback() {
    this.router.navigateByUrl('/Dashboard');
  }

  renderChart() {
    const ctx = document.getElementById('myBarChart') as HTMLCanvasElement;

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: this.userNames,// X-axis: Users
        datasets: [
          {
            label: 'Pending',
            data: this.pendingCount, // John, Peter
            backgroundColor: 'rgba(255, 206, 86, 0.7)',
          },
          {
            label: 'Completed',
            data: this.completedCount,
            backgroundColor: 'rgba(75, 192, 192, 0.7)',
          },
          {
            label: 'Inprogress',
            data: this.inprogressCount,
            backgroundColor: 'rgba(153, 102, 255, 0.7)',
          },
        ],
      },
      options: {
        maintainAspectRatio: false,

        responsive: true,
        plugins: {
          title: {
            display: true,
            text: 'Task Status per User',
          },
        },
        scales: {
          x: {
            stacked: false,
          },
          y: {
            beginAtZero: true,
            // min:0,
            // suggestedMax:50,
            // ticks: {
            //   stepSize: 5, // optional, for cleaner spacing
            // }
           
          },
        },
      },
    });
  }

  ngOnInit() {
    this.userWiseTaskReport();
  }
  userWiseTaskReport() {
    this.taskService.getUserTaskReport().subscribe((res) => {
      console.log(res, "res")
      if (res) {
        this.taskreports= res;
        this.userNames=this.taskreports.map((e:any)=>e.user.firstName);
        this.pendingCount=this.taskreports.map((e:any)=>e.taskStats.pendingCount);
        this.inprogressCount=this.taskreports.map((e:any)=>e.taskStats.inProgressCount);
        this.completedCount=this.taskreports.map((e:any)=>e.taskStats.completedCount);
        this.renderChart();
        console.log(this.pendingCount,this.completedCount,this.inprogressCount,"unames")
      }
    })
  }
}
