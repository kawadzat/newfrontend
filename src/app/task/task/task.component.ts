import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TaskService } from '../task.service';
import { UserService } from 'src/app/service/user.service';
import { AssertService } from 'src/app/service/assert.service';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { MessageService } from 'primeng/api';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css'],
})
export class TaskComponent implements OnInit {
  submitMeeting() {
    throw new Error('Method not implemented.');
  }
  showMeetingModal: boolean = false;
  editMeetingModal: boolean = false;
  // Declare the form group
  taskForm: FormGroup;
  roles: any = localStorage.getItem('roles');
  tasks: any[] = [];
  dropdownOptions: any[] = [];
  userList: any[] = [];
  departmentList: any[] = [];
  selectedStationId: any = '';
  selectedDeptId: any = '';
  router: any;
  filter: any = 'owned';
  editTaskModal: boolean = false;
  selectedTaskId: number;
  formSubmitted: boolean = false;
  meetingForm: FormGroup<any>;

  // Inject FormBuilder into the constructor
  constructor(
    private spinner: NgxSpinnerService,
    private fb: FormBuilder,
    private messageService: MessageService,
    private assertService: AssertService,
    private taskService: TaskService,
    private userService: UserService
  ) {
    const localUserData: any = localStorage.getItem('user');
    const userData = JSON.parse(localUserData);
    this.departmentList = userData.departments;
    this.dropdownOptions = userData.stations;
  }

  ngOnInit(): void {
    // Initialize the form group with form controls and validators
    this.taskForm = this.fb.group({
      // Start Date and Due Date are required
      startDate: [null, Validators.required],
      dueDate: [null, Validators.required],

      // Title is required and should have a minimum length of 3 characters
      title: ['', [Validators.required, Validators.minLength(3)]],

      // Description is required and should have a minimum length of 10 characters
      description: ['', [Validators.required, Validators.minLength(1)]],
      // Status (priority) is required
      priority: ['', Validators.required],

      // Status (priority) is required
      status: ['', Validators.required],
      assignedUserIds: [2],
    });

    this.getAllTasks();
    // this.fetchStations();
    // this.fetchDepartments();
  }

  downloadPdf() {
    const doc = new jsPDF();

    const logoImg = new Image();
    logoImg.src = 'assets/img/logo.png';
    logoImg.onload = () => {
      const logoWidth = 20;
      const logoHeight = 20;
      const logoX = 10;
      const logoY = 8;
      doc.addImage(logoImg, 'PNG', logoX, logoY, logoWidth, logoHeight);

      const title = 'Judicial Service Commission';
      const subtitle = 'Task Management';

      doc.setFontSize(16);
      const pageWidth = doc.internal.pageSize.width;
      const titleX = (pageWidth - doc.getTextWidth(title)) / 2;
      doc.text(title, titleX, 20);

      doc.setFontSize(14);
      const subtitleX = (pageWidth - doc.getTextWidth(subtitle)) / 2;
      doc.text(subtitle, subtitleX, 30);

      const footerText = 'World class justice system @ 2024';
      doc.setFontSize(10);
      const footerTextX = (pageWidth - doc.getTextWidth(footerText)) / 2;
      const footerTextY = doc.internal.pageSize.height - 10;

      doc.text(footerText, footerTextX, footerTextY);

      const columns = [
        'Start Date',
        'Task Title',
        'Description',
        'Priority',
        'Due Date',
        'Status',
      ];

      const rows: any[][] = [];
      this.tasks.forEach((item: any) => {
        const row = [
          this.formatDate(item.startDate),
          item.title,
          item.description,
          item.priority,
          this.formatDate(item.dueDate),

          item.status,
        ];
        rows.push(row);
      });

      autoTable(doc, {
        startY: 45,
        head: [columns],
        body: rows,
        theme: 'grid',
        styles: {
          fontSize: 6,
          cellPadding: 3,
        },
        headStyles: {
          fillColor: [22, 160, 133],
          fontStyle: 'bold',
        },
        alternateRowStyles: {
          fillColor: [240, 240, 240],
        },
        columnStyles: {
          8: { cellWidth: 40 },
        },
        bodyStyles: {
          fontStyle: 'bold',
        },
      });

      doc.save('Department Management.pdf');
    };
  }

  formatDate(inputDate: string | number | Date) {
    const dateObj = new Date(inputDate);
    const day = String(dateObj.getDate()).padStart(2, '0');
    const month = String(dateObj.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const year = dateObj.getFullYear();
    return `${day}/${month}/${year}`;
  }

  getAllTasks() {
    this.spinner.show();
    console.log(this.selectedStationId, this.selectedDeptId, 'sdt');
    this.taskService
      .getAllTasks(this.filter, this.selectedStationId, this.selectedDeptId)
      .subscribe(
        (res: any) => {
          console.log(res, 'res');
          this.tasks = res.content;
          this.spinner.hide();
        },
        (error) => {
          this.spinner.hide();
        }
      );
  }

  fetchStations(): void {
    this.assertService.getStations().subscribe((stations: any[]) => {
      console.log(stations);
      if (Array.isArray(stations)) {
        // Check if stations is an array
        this.dropdownOptions = stations.map((station: any) => ({
          label: station.name,
          value: station.id,
        }));
      } else {
        console.error('Stations data is not an array:', stations);
      }
      // this.selectedStationId = stations.length > 0 ? stations[0].id : null;
      this.getTaskListByStation();
      console.log(this.dropdownOptions);
    });
  }

  getTaskListByStation() {}

  getAllUsers() {
    this.taskService.getFellowStationAndDepartments().subscribe((res: any) => {
      console.log(res, 'res');
      this.userList = res;
      // this.dropdownOptions = res[0].station.length ? res[0].station : [];
    });
  }

  // Method to handle form submission
  submittask() {
    this.spinner.show();
    this.formSubmitted = true;
    console.log(this.taskForm, this.taskForm.valid);
    if (this.taskForm.valid) {
      if (!this.editTaskModal) {
        this.taskService.createTask(this.taskForm.value).subscribe({
          next: (res: any) => {
            console.log(res, 'res');
            if (res.message === 'Task Created Successfully') {
              this.formSubmitted = false;
              this.messageService.add({
                severity: 'success',
                summary: 'Successful',
                detail: 'Task created successfully!',
                life: 3000,
              });
              this.spinner.hide();
              this.showTaskListModal = false;
              setTimeout(() => {
                this.getAllTasks();
                this.taskForm.reset();
              }, 4000);
            }
          },
          error: (err) => {
            console.error('❌ Error response:', err);

            const errorMessage =
              err?.error?.message || 'An unexpected error occurred';
            this.formSubmitted = false;

            this.messageService.add({
              severity: 'error',
              summary: 'Validation Error',
              detail: err,
              life: 3000,
            });

            this.spinner.hide();
          },
        });

        this.spinner.hide();

        // If form is valid, log the form values to the console
        console.log('Form Submitted:', this.taskForm.value);
      } else {
        this.taskService
          .editTask(this.taskForm.value, this.selectedTaskId)
          .subscribe({
            next: (res: any) => {
              console.log('edit', res);
              if ((res.message = 'Task Updated Successfully')) {
                this.formSubmitted = false;
                this.messageService.add({
                  severity: 'success',
                  summary: 'Successful',
                  detail: 'Task updated successfully!',
                  life: 3000,
                });
                this.spinner.hide();

                this.editTaskModal = false;
                this.showTaskListModal = false;
                setTimeout(() => {
                  this.getAllTasks();
                  this.taskForm.reset();
                }, 2000);
              }
            },
            error: (err) => {
              console.error('❌ Error response:', err);

              const errorMessage =
                err?.error?.message || 'An unexpected error occurred';
              this.formSubmitted = false;

              this.messageService.add({
                severity: 'error',
                summary: 'Validation Error',
                detail: err,
                life: 3000,
              });

              this.spinner.hide();
            },
          });
      }
    }
  }

  cancelTask(): void {
    // Reset the form to clear the inputs and validation errors
    this.taskForm.reset();
    this.taskForm.reset();
    this.showTaskListModal = false;
    // Optionally, log a message to the console for debugging
    console.log('Task has been cancelled and form reset');

    // If you need to perform any additional cancellation actions, you can add them here.
    // For example, navigating to another page, etc.
  }

  showTaskListModal = false;

  openTaskListModal() {
    console.log('add modal');
    this.getAllUsers();
    this.showTaskListModal = true;
  }

  filterTask($event: any, type: string) {
    console.log(this.filter, 'fil');
    this.getAllTasks();
  }
  clearFilter() {
    this.filter = '';
    this.selectedStationId = '';
    this.selectedDeptId = '';
    this.getAllTasks();
  }
  cancelModal() {
    this.showTaskListModal = false; // Hide modal on close button
  }
  deleteTask(taskId: number) {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(taskId).subscribe((res: any) => {
        if (res.message == 'Task deleted successfully') {
          this.getAllTasks();
        }
      });
    }
  }

  editTask(task: any) {
    this.editTaskModal = true;
    this.getAllUsers();
    console.log(
      new Date(task.dueDate),
      new Date(task.startDate),
      task.startDate
    );
    this.selectedTaskId = task.id;
    this.showTaskListModal = true;
    const startDate = new Date(task.startDate);
    const endDate = new Date(task.dueDate);
    this.taskForm.patchValue({
      startDate: startDate.toISOString().split('T')[0],
      dueDate: endDate.toISOString().split('T')[0],
      status: task.status,
      priority: task.priority,
      assignedUserIds: task.assignedUserIds,
      title: task.title,
      description: task.description,
    });
    console.log(this.taskForm);
    // console.log('Editing task:', task);

    // Implement task editing logic here
  }

  getEventValue(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  goback() {
    this.router.navigateByUrl('/Dashboard');
  }

  //meeting code

  openCreateMeetingModal() {
    this.editMeetingModal = false;
    this.showMeetingModal = true;
  }
  openEditMeetingModal() {
    this.editMeetingModal = true;
    this.showMeetingModal = true;
  }

  // To close the modal
  cancelMeeting() {
    this.showMeetingModal = false;
    this.editMeetingModal = false;
  }
}
