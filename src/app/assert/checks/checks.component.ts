import { ChangeDetectorRef, Component, OnInit } from '@angular/core';

import { Checks } from 'src/app/interface/checks';
import { ChecksService } from 'src/app/service/checks.service';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { ConfirmationService, MessageService } from 'primeng/api';

@Component({
  selector: 'app-checks',
  templateUrl: './checks.component.html',
  styleUrls: ['./checks.component.css']
})


export class ChecksComponent implements OnInit {
exportPdf() {
throw new Error('Method not implemented.');
}

  onStationChange(stationId: any) {
    this.selectedStationId = stationId;
    this.fetchStationsChecks();
  }



  showModal() {
    this.displayModal = true;
  }

  hideModal() {
    this.displayModal = false;
    this.removeQueryParam();
  }
  displayModal: boolean = false;



  checksMaster: any;
  checks: any[];
  assetId: number;
  assertName: string;

  selectedStationId: number;
  selectedAssetId: any;
  dropdownOptions: any[] = [];


  constructor(
    private checksService: ChecksService,
    private cdr: ChangeDetectorRef, private route: ActivatedRoute,
    private router: Router,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
  ) { }
  ngOnInit(): void {
    this.fetchStations();
    this.route.queryParams.subscribe(params => {
      if (!this.assetId) {
        this.assetId = params['id'];
        this.assertName = params['name'];
        if (this.assetId && this.assertName) {
          console.log(this.assetId);
          this.showModal();
        }
      }
    });
  }


  removeQueryParam(): void {
    // Remove the id from the URL without reloading the page
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { id: null, name: null },
      queryParamsHandling: 'merge'
    });
  }
  //method  fetch  stations
  fetchStationsChecks(): void {
    this.checksService.getStationsChecks(this.selectedStationId).subscribe(stations => {
      this.checksMaster = stations;
      this.checks = stations.checksList;
    });
  }


  fetchStations(): void {
    this.checksService.getStations().subscribe(stations => {
      console.log(stations);
      if (Array.isArray(stations)) { // Check if stations is an array
        this.dropdownOptions = stations.map((station: any) => ({
          label: station.name,
          value: station.id
        }));
      } else {
        console.error('Stations data is not an array:', stations);
      }
      this.selectedStationId = stations.length > 0 ? stations[0].id : null;
      this.fetchStationsChecks();
      console.log(this.dropdownOptions);
      this.cdr.detectChanges(); // Manually trigger change detection
    });

  }

  createCheck() {
    this.checksService.addCheck(this.assetId).pipe(
      // Handle success
      catchError((error) => {
        // Assuming the error response has a 'message' field
        let errorMessage = error.error && error.error.message ? error.error.message : 'Something went wrong';
        this.messageService.add({ severity: 'error', summary: 'Error', detail: errorMessage, life: 3000 });
        return throwError(error);
      })
    ).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Check Added Successfully for Asset!', life: 3000 });
        this.hideModal();
        this.removeQueryParam();
        this.fetchStationsChecks();
      },
      error: (error) => {
        // Handle any other errors that might occur after catchError
        console.error('An unexpected error occurred:', error);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: error, life: 3000 });
      }
    });
  }
  // onStationChange(stationId: number): void {
  //   this.selectedStationId = stationId;
  //   this.getassertListWithId(stationId);
  //   console.log('Selected Station ID:', this.selectedStationId);
  //   this.getassertList();
  //   this.fetchOffices();
  //   // Add your logic here to handle the selected station ID
  // }



}
