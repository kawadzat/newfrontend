import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { StatisticsService } from 'src/app/statistics/statistics.service';
import {
  Chart,
  ChartConfiguration,
  registerables,
  TooltipItem,
} from 'chart.js';
import DataLabelsPlugin from 'chartjs-plugin-datalabels';
import autoTable from 'jspdf-autotable';
import jsPDF from 'jspdf';
import { catchError, Observable, throwError } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { TaskService } from 'src/app/task/task.service';
import { LicenceService } from 'src/app/service/licence.service';
import { AntivirusService } from 'src/app/service/antivirus.service';
import { LaptopService } from 'src/app/itinventory/laptop.service';
import { MaintenanceService } from 'src/app/itinventory/maintenance.service';
import { SslCertificateService } from 'src/app/service/sslcertificate.service';
import { LinesService } from 'src/app/service/lines.service';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';

Chart.register(...registerables, DataLabelsPlugin);

interface task {
  name: string;
  total: number;
}

interface AssetStat {
  name: string;
  total: number;
}

interface statistics {
  count: number;
}

export interface Station {
  station_id: number;
  assignedTaskCount: any;
  stationName: string;
  province: {
    id: number;
    name: string;
    stationId: number | null;
  };
}

interface StationAssetStats {
  totalAsserts: number;
  totalFixedAsserts: number;
  totalCurrentAsserts: number;
  totalMovableAsserts: number;
  assetsStats: AssetStat[];
}

interface StationItemStat {
  stationId: number;
  name: string;
  total: number;
  assetsStats: StationAssetStats;
}

interface StationStatsResponse {
  totalStations: number;
  count: number;
  stationItemStats: StationItemStat[];
}

export interface AssetItem {
  id: number;
  date: Date;
  assetDisc: string;
  assetNumber: string;
  movable: boolean;
  serialNumber: string;
  invoiceNumber: string;
  assertType: string;
  location: string;
  officeLocation: {
    id: number;
    name: string;
  };
  initialRemarks: string;
  status?: 'Active' | 'Inactive';
  isMovable?: boolean;
  type?: string;
  name?: string;
}

export interface Province {
  id: number;
  name: string;
}

@Component({
  selector: 'app-asset-per-station-stats',
  templateUrl: './asset-per-station-stats.component.html',
  styleUrls: ['./asset-per-station-stats.component.css'],
})
export class AssetPerStationStatsComponent implements OnInit {
  @ViewChild('assetDialog') assetDialog!: ElementRef<HTMLDialogElement>;
  @ViewChild('summaryDialog') summaryDialog!: ElementRef<HTMLDialogElement>;
  @ViewChild('assetTypeChartCanvas')
  assetTypeChartCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('bubbleChartCanvas')
  bubbleChartCanvas!: ElementRef<HTMLCanvasElement>;

  private horizontalBarChart: Chart | null = null;
  private donutChart: Chart<'doughnut', number[], string> | null = null;
  private bubbleChart: Chart | null = null;
  private assetTypeChart: Chart | null = null;

  stationStats: StationStatsResponse = {
    totalStations: 0,
    count: 0,
    stationItemStats: [],
  };

  selectedProvince: string = '';
  selectedAssets: AssetItem[] = [];
  filteredAssets: AssetItem[] = [];
  assignedTaskCount!: number;
  pendingTaskCount!: number;
  completedTaskCount!: number;
  provinces: Province[] = [];
  stations: Station[] = [];
  selectedStation: Station | null = null;

  assets: any[] = [];
  //pushed
  movableAssetsCount: number = 0;
  immovableAssetsCount: number = 0;
  countlicence: number = 0;
  linesCount: number = 0;
  // Pagination properties
  currentPage = 0;
  pageSize = 10;
  totalPages = 0;
  totalElements = 0;
  assetList: any = [];
  roles: any = [];
  totalAssertsList: any[];
  movableAssets: any[];
  userAssertsGroupedByStations: any;
  userAssertsGroupedByStationsCount: any;
  movableAssertsCount: any;
  LaptopCount: number = 0;
  userId: any;
  sslCertificatesCount: number = 0;

  constructor(
    private taskService: TaskService,
    private statisticsService: StatisticsService,
    private licenceService: LicenceService, 
    private antivirusService: AntivirusService,
    private laptopService: LaptopService,
    private maintenanceService: MaintenanceService,
    private sslCertificateService: SslCertificateService,
    private linesService: LinesService,
    private router: Router
  ) {
    const localUserData: any = localStorage.getItem('user');
    const userData = JSON.parse(localUserData);
    this.userId = userData.id;
    console.log(this.userId, 'uid');
  }

  ngOnInit() {
    this.loadStationStats();
    this.getCountuserStations();
    this.getTotalAssert();
    this.getAllUserAsserts();
    this.getAllMovableAsserts();
    this.getLaptopCount();
    this.getAssignedTaskCount();
    this.getTaskReport();
    this.roles = JSON.parse(localStorage.getItem('roles') || '');
    console.log(typeof this.roles, this.roles == 'ADMINOFFICER');



    this.licenceService.getAllLicenses().subscribe({
      next: (licenses) => {
        this.countlicence = licenses.length;
      },
      error: (err) => {
        this.countlicence = 0;
      }
    });

    // Fetch SSL certificates count for dashboard card
    this.sslCertificateService.getAll().subscribe({
      next: (certs) => {
        this.sslCertificatesCount = certs.length;
      },
      error: () => {
        this.sslCertificatesCount = 0;
      }
    });

    // Fetch lines count for dashboard card using backend count endpoint
    this.linesService.getLinesCount().subscribe({
      next: (count) => {
        this.linesCount = count ?? 0;
      },
      error: () => {
        this.linesCount = 0;
      }
    });

  }

  goToSslCertificates() {
    this.router.navigate(['/itinventory/SSLCertificate']);
  }

  downloadLines() {
    this.linesService.getAllLines().subscribe({
      next: (lines) => {
        const doc = new jsPDF();
        const title = 'Lines Report';
        doc.setFontSize(18);
        doc.text(title, 14, 18);

        const columns = [
          'Full Name',
          'Network',
          'Phone Number',
          'Status'
        ];
        const rows = lines.map(l => [
          l.fullName ?? '',
          l.network ?? '',
          l.phoneNumber ?? '',
          l.status ?? ''
        ]);

        autoTable(doc, {
          startY: 28,
          head: [columns],
          body: rows,
          styles: { fontSize: 10 },
          headStyles: { fillColor: [102, 126, 234] }
        });

        doc.save('Lines_Report.pdf');
      },
      error: () => {
        // Fallback: still generate an empty report so the user gets a document
        const doc = new jsPDF();
        doc.setFontSize(18);
        doc.text('Lines Report', 14, 18);

        const columns = ['Full Name', 'Network', 'Phone Number', 'Status'];
        autoTable(doc, {
          startY: 28,
          head: [columns],
          body: [],
          styles: { fontSize: 10 },
          headStyles: { fillColor: [102, 126, 234] }
        });

        doc.setFontSize(12);
        doc.text('No data available or failed to fetch lines.', 14, 40);
        doc.save('Lines_Report.pdf');
      }
    });
  }
  getAssignedTaskCount() {
    this.taskService.getAllTasks('assigned', '', '').subscribe((res: any) => {
      this.assignedTaskCount = res.content.length;
    });
  }
  getTaskReport() {
    this.taskService.getTaskStatusReport(this.userId).subscribe((res: any) => {
      this.pendingTaskCount = res.inProgressCount;
      this.completedTaskCount = res.completedCount;
    });
  }

  getAllUserAsserts() {
    this.statisticsService.getUserAssertsGroupedByStations().subscribe({
      next: (data) => {
        this.userAssertsGroupedByStations = data.stationWiseAsserts;
        this.userAssertsGroupedByStationsCount = data.totalAsserts;
        console.log(this.userAssertsGroupedByStations, 'sdjiui');
      },
      error: (error) => {
        console.error('Error fetching all assets', error);
      },
    });
  }

  loadAllAssets() {
    this.statisticsService.getAllAssets().subscribe({
      next: (data) => {
        this.assetList = data;
        console.log(this.assetList);
      },
      error: (error) => {
        console.error('Error fetching all assets', error);
      },
    });
  }













  

  loadStationStats() {
    // this.statisticsService.getStationStats().subscribe({
    //   next: (data: StationStatsResponse) => {
    //     this.stationStats = data;
    //     // Calculate movable and immovable assets
    //     this.movableAssetsCount = this.stationStats.stationItemStats.reduce((sum, station) =>
    //       sum + (station.assetsStats.totalMovableAsserts || 0), 0);
    //     this.immovableAssetsCount = this.stationStats.stationItemStats.reduce((sum, station) =>
    //       sum + ((station.assetsStats.totalAsserts || 0) - (station.assetsStats.totalMovableAsserts || 0)), 0);
    //     this.initializeCharts();
    //     this.initializeAssetTypeChart();
    //   },
    //   error: (error) => {
    //     console.error('Error fetching station stats', error);
    //   }
    // });
  }

  getCountuserStations() {
    this.statisticsService.getCountuserStations().subscribe({
      next: (data: any) => {
        this.stationStats = data.count;
      },
    });
  }

  loadProvinces() {
    this.statisticsService.getProvinces().subscribe({
      next: (provinces: Province[]) => {
        this.provinces = provinces;

        // Select the first province by default if provinces exist
        if (provinces.length > 0) {
          this.selectedProvince = provinces[0].name;
          this.selectProvince(this.selectedProvince);
        }
      },
      error: (error) => {
        console.error('Error fetching provinces', error);
        this.provinces = []; // Ensure provinces is an empty array on error
      },
    });
  }

  private initializeCharts() {
    try {
      // Destroy existing charts
      if (this.horizontalBarChart) {
        this.horizontalBarChart.destroy();
      }
      if (this.donutChart) {
        this.donutChart.destroy();
      }
      if (this.bubbleChart) {
        this.bubbleChart.destroy();
      }

      // Set all charts to null
      this.horizontalBarChart = null;
      this.donutChart = null;
      this.bubbleChart = null;

      // Initialize new charts
      setTimeout(() => {
        this.initializeHorizontalBarChart();
        this.initializeDonutChart();
        this.initializeBubbleChart();
      }, 0);
    } catch (error) {
      console.error('Error initializing charts:', error);
    }
  }

  private initializeHorizontalBarChart() {
    try {
      const canvas = document.getElementById(
        'horizontalBarChart'
      ) as HTMLCanvasElement;
      if (!canvas) {
        console.error('horizontalBarChart canvas not found');
        return;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        console.error('Failed to get 2D context for horizontalBarChart');
        return;
      }

      if (!this.stationStats?.stationItemStats?.length) {
        console.warn('No station stats data available for horizontalBarChart');
        return;
      }

      const sortedStats = [...this.stationStats.stationItemStats]
        .sort((a, b) => (b.total || 0) - (a.total || 0))
        .slice(0, 10);

      this.horizontalBarChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: sortedStats.map(
            (station) => station.name || 'Unknown Station'
          ),
          datasets: [
            {
              label: 'Total Assets',
              data: sortedStats.map((station) => station.total || 0),
              backgroundColor: 'rgba(59, 130, 246, 0.6)',
              borderColor: 'rgba(59, 130, 246, 0.8)',
              borderWidth: 1,
              borderRadius: 4,
              maxBarThickness: 40,
            },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: {
            padding: {
              left: 10,
              right: 10,
              top: 0,
              bottom: 0,
            },
          },
          plugins: {
            legend: {
              display: false,
            },
            tooltip: {
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              titleColor: 'white',
              bodyColor: 'rgba(255, 255, 255, 0.8)',
            },
          },
          scales: {
            x: {
              beginAtZero: true,
              grid: {
                display: false,
              },
              ticks: {
                color: 'rgba(0, 0, 0, 0.6)',
                font: {
                  size: 10,
                },
              },
            },
            y: {
              grid: {
                display: false,
              },
              ticks: {
                color: 'rgba(0, 0, 0, 0.6)',
                font: {
                  size: 10,
                },
              },
            },
          },
        },
      });
    } catch (error) {
      console.error('Error initializing horizontal bar chart:', error);
    }
  }

  private initializeDonutChart() {
    try {
      const canvas = document.getElementById('donutChart') as HTMLCanvasElement;
      if (!canvas) {
        console.error('donutChart canvas not found');
        return;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        console.error('Failed to get 2D context for donutChart');
        return;
      }

      if (!this.stationStats?.stationItemStats?.length) {
        console.warn('No station stats data available for donutChart');
        return;
      }

      const movableAssets = this.stationStats.stationItemStats.reduce(
        (total, station) =>
          total + (station.assetsStats.totalMovableAsserts || 0),
        0
      );
      const immovableAssets = this.stationStats.stationItemStats.reduce(
        (total, station) =>
          total + (station.assetsStats.totalFixedAsserts || 0),
        0
      );

      const total = movableAssets + immovableAssets;
      if (total === 0) {
        console.warn('Total assets is zero, skipping donut chart');
        return;
      }

      this.donutChart = new Chart<'doughnut', number[], string>(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Movable Assets', 'Immovable Assets'],
          datasets: [
            {
              data: [movableAssets, immovableAssets],
              backgroundColor: [
                'rgba(59, 130, 246, 0.8)', // Blue for Movable
                'rgba(234, 88, 12, 0.8)', // Orange for Immovable
              ],
              borderColor: ['rgb(59, 130, 246)', 'rgb(234, 88, 12)'],
              borderWidth: 1,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: {
            padding: {
              left: 0,
              right: 0,
            },
          },
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                boxWidth: 20,
                usePointStyle: true,
                pointStyle: 'circle',
              },
            },
            title: {
              display: true,
              text: 'Asset Type Distribution',
              font: {
                size: 16,
                weight: 'bold',
              },
            },
            tooltip: {
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              padding: 12,
              callbacks: {
                label: (tooltipItem: TooltipItem<'doughnut'>) => {
                  const value = tooltipItem.parsed;
                  const percentage = ((value / total) * 100).toFixed(1);
                  return `${tooltipItem.dataset.label}: ${value} (${percentage}%)`;
                },
              },
            },
          },
        },
      });
    } catch (error) {
      console.error('Error creating donutChart:', error);
    }
  }

  private initializeBubbleChart() {
    try {
      const canvas = document.getElementById(
        'bubbleChart'
      ) as HTMLCanvasElement;
      if (!canvas) {
        console.error('bubbleChart canvas not found');
        return;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        console.error('Failed to get 2D context for bubbleChart');
        return;
      }

      this.bubbleChart = new Chart(ctx, {
        type: 'bubble',
        data: {
          datasets: [
            {
              label: 'Asset Distribution',
              data: this.stationStats.stationItemStats.map((stat, index) => ({
                x: index,
                y: stat.total,
                r: Math.max(5, stat.assetsStats.totalAsserts * 3), // Ensure minimum bubble size
              })),
              backgroundColor: this.stationStats.stationItemStats.map(
                (_, index) => this.getColorForIndex(index)
              ),
              borderColor: this.stationStats.stationItemStats.map((_, index) =>
                this.getColorForIndex(index)
              ),
              borderWidth: 1,
              hoverBackgroundColor: this.stationStats.stationItemStats.map(
                (_, index) => this.getColorForIndex(index) + '80'
              ), // Slightly transparent on hover
            },
          ],
        },
        options: {
          responsive: true,
          layout: {
            padding: 10,
          },
          plugins: {
            title: {
              display: true,
              text: 'Asset Distribution by Station',
              font: {
                size: 16,
                weight: 'bold',
              },
            },
            tooltip: {
              backgroundColor: 'rgba(0,0,0,0.7)',
              titleFont: {
                size: 14,
                weight: 'bold',
              },
              bodyFont: {
                size: 12,
              },
              callbacks: {
                label: (tooltipItem: TooltipItem<'bubble'>) => {
                  const stat =
                    this.stationStats.stationItemStats[tooltipItem.dataIndex];
                  return [
                    `Station: ${stat.name}`,
                    `Total Assets: ${tooltipItem.parsed.y}`,
                    `Movable Assets: ${stat.assetsStats.totalMovableAsserts}`,
                    `Immovable Assets: ${stat.assetsStats.totalFixedAsserts}`,
                  ];
                },
              },
            },
            datalabels: {
              display: false, // Hide labels by default
            } as any,
          },
          scales: {
            x: {
              title: {
                display: true,
                text: 'Station Index',
              },
              grid: {
                display: false,
              },
            },
            y: {
              title: {
                display: true,
                text: 'Total Assets',
              },
              grid: {
                color: 'rgba(0,0,0,0.1)',
              },
            },
          },
        } as any,
      });
    } catch (error) {
      console.error('Error creating bubbleChart:', error);
    }
  }

  private initializeAssetTypeChart() {
    if (this.assetTypeChartCanvas) {
      const assetTypes = this.getAssetTypeDistribution();

      // Prepare data for pie chart
      const labels = Object.keys(assetTypes);
      const data = Object.values(assetTypes);

      // Generate colors for each asset type
      const backgroundColors = labels.map((_, index) =>
        this.getColorForIndex(index)
      );

      // this.assetTypeChart = new Chart(this.assetTypeChartCanvas.nativeElement, {
      //   type: 'pie',
      //   data: {
      //     labels: labels,
      //     datasets: [{
      //       data: data,
      //       backgroundColor: backgroundColors,
      //       hoverBackgroundColor: backgroundColors.map(color => this.adjustColorBrightness(color, 1.2))
      //     }]
      //   },
      //   options: {
      //     responsive: true,
      //     plugins: {
      //       title: {
      //         display: true,
      //         text: 'Asset Type Distribution'
      //       },
      //       tooltip: {
      //         callbacks: {
      //           label: (context) => {
      //             const label = context.label || '';
      //             const value = context.parsed || 0;
      //             const total = context.dataset.data.reduce((a, b) => a + b, 0);
      //             const percentage = ((value / total) * 100).toFixed(2);
      //             return `${label}: ${value} (${percentage}%)`;
      //           }
      //         }
      //       },
      //       datalabels: {
      //         color: 'white',
      //         font: {
      //           weight: 'bold'
      //         },
      //         formatter: (value, context) => {
      //           // const total = context.dataset.data.reduce((a, b)=>a+b);
      //           // const percentage = ((value / total) * 100).toFixed(2);
      //           const percentage = 60;
      //           return `${percentage}%`;
      //         }
      //       }
      //     }
      //   }
      // } as ChartConfiguration<'pie', number[], string>);
    }
  }

  // Helper method to generate consistent colors
  private getColorForIndex(index: number): string {
    const colors = [
      'rgba(54, 162, 235, 0.6)', // Blue
      'rgba(255, 99, 132, 0.6)', // Red
      'rgba(75, 192, 192, 0.6)', // Green
      'rgba(255, 206, 86, 0.6)', // Yellow
      'rgba(153, 102, 255, 0.6)', // Purple
      'rgba(255, 159, 64, 0.6)', // Orange
      'rgba(199, 199, 199, 0.6)', // Grey
    ];
    return colors[index % colors.length];
  }

  // Helper method to adjust color brightness
  private adjustColorBrightness(color: string, factor: number): string {
    // Convert hex to RGB
    const hex = color.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    // Adjust brightness
    const adjustedR = Math.min(255, Math.round(r * factor));
    const adjustedG = Math.min(255, Math.round(g * factor));
    const adjustedB = Math.min(255, Math.round(b * factor));

    // Convert back to hex
    return `#${adjustedR.toString(16).padStart(2, '0')}${adjustedG
      .toString(16)
      .padStart(2, '0')}${adjustedB.toString(16).padStart(2, '0')}`;
  }

  // Modify getAssetTypeDistribution to return an object with asset types and their counts
  private getAssetTypeDistribution(): { [key: string]: number } {
    const typeDistribution: { [key: string]: number } = {};

    this.assets.forEach((asset) => {
      const type = asset.assertType || 'Unknown';
      typeDistribution[type] = (typeDistribution[type] || 0) + 1;
    });

    return typeDistribution;
  }

  openAssetDialog() {
    this.loadAllAssets();
    console.log('Opening asset dialog', this.assetDialog);
    if (this.assetDialog && this.assetDialog.nativeElement) {
      try {
        this.assetDialog.nativeElement.showModal();
      } catch (error) {
        console.error('Error opening dialog:', error);
      }
    } else {
      console.warn('Asset dialog reference is not available');
    }
  }

  closeDialog() {
    this.resetSelections();
    this.assetDialog.nativeElement.close();
  }

  resetSelections() {
    this.selectedProvince = '';
    this.selectedAssets = [];
    this.filteredAssets = [];
  }
  getTotalAssert() {
    this.statisticsService.getAllTotalAssets().subscribe({
      next: (data: any[]) => {
        this.totalAssertsList = data;
        console.log(data, 'total@@@@@@@@@@@@@@@@@#############');
      },
      error: (error) => {
        console.error('Error fetching movable assert', error);
      },
    });
  }
  // ... existing code ...
  downloadAntivirus() {
    this.antivirusService.getAllAntivirus().subscribe({
      next: (antivirusList) => {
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
          const subtitle = 'Antivirus Information Report';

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
            'Antivirus Name',
            'Key',
            'Status',
            'Version',
            'Vendor',
            'License Expiry',
            'Laptop Serial',
            'Issued To',
            'Department',
            'Station'
          ];

          const rows: any[][] = [];
          antivirusList.forEach((item: any) => {
            const row = [
              item.antivirusName || 'N/A',
              item.antivirusKey || 'N/A',
              item.status || item.licenseStatus || 'N/A',
              item.version || 'N/A',
              item.vendor || 'N/A',
              item.licenseExpirationDate || item.formattedExpirationDate || 'N/A',
              item.laptopSerialNumber || 'N/A',
              item.laptopIssuedTo || 'N/A',
              item.laptopDepartment || 'N/A',
              item.laptopStation || 'N/A'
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
              0: { cellWidth: 25 }, // Antivirus Name
              1: { cellWidth: 20 }, // Key
              2: { cellWidth: 15 }, // Status
              3: { cellWidth: 15 }, // Version
              4: { cellWidth: 20 }, // Vendor
              5: { cellWidth: 20 }, // License Expiry
              6: { cellWidth: 20 }, // Laptop Serial
              7: { cellWidth: 20 }, // Issued To
              8: { cellWidth: 20 }, // Department
              9: { cellWidth: 20 }  // Station
            },
            bodyStyles: {
              fontStyle: 'bold',
            },
          });

          doc.save('Antivirus_Information_Report.pdf');
        };
      },
      error: (err) => {
        console.error('Failed to fetch antivirus data', err);
      }
    });
  }

  downloadLaptop() {
    console.log('Starting downloadLaptop()...');
    this.laptopService.getAllLaptops().subscribe({
      next: (laptopList) => {
        console.log('Laptop data received:', laptopList);
        console.log('Number of laptops:', laptopList ? laptopList.length : 0);
        
        if (!laptopList || laptopList.length === 0) {
          console.warn('No laptop data received or empty array');
          alert('No laptop data available to download.');
          return;
        }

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
          const subtitle = 'IT Assets (Laptops) Information Report';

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
            'Serial Number',
            'Model',
            'Manufacturer',
            'Status',
            'Issued To',
            'Department',
            'Station',
            'Purchase Date',
            'Issue Date',
            'Condition',
            'Operating System',
            'RAM (GB)',
            'Processor',
            'Storage',
            'Cost'
          ];

          const rows: any[][] = [];
          laptopList.forEach((laptop: any, index: number) => {
            console.log(`Processing laptop ${index + 1}:`, laptop);
            
            const storageInfo = laptop.storage ? 
              `${laptop.storage.type} ${laptop.storage.capacity}GB` : 
              'N/A';
            
            const row = [
              laptop.serialNumber || 'N/A',
              laptop.model || 'N/A',
              laptop.manufacturer || 'N/A',
              laptop.status || 'N/A',
              laptop.issuedTo || 'N/A',
              laptop.department || 'N/A',
              laptop.station || 'N/A',
              laptop.purchaseDate ? this.formatDate(laptop.purchaseDate) : 'N/A',
              laptop.issueDate ? this.formatDate(laptop.issueDate) : 'N/A',
              laptop.condition || 'N/A',
              laptop.operatingSystem || 'N/A',
              laptop.ram ? `${laptop.ram}GB` : 'N/A',
              laptop.processor ? `${laptop.processor}GHz` : 'N/A',
              storageInfo,
              laptop.cost ? `$${laptop.cost}` : 'N/A'
            ];
            rows.push(row);
          });

          console.log('Generated rows for PDF:', rows.length);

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
              0: { cellWidth: 20 }, // Serial Number
              1: { cellWidth: 20 }, // Model
              2: { cellWidth: 20 }, // Manufacturer
              3: { cellWidth: 15 }, // Status
              4: { cellWidth: 20 }, // Issued To
              5: { cellWidth: 20 }, // Department
              6: { cellWidth: 20 }, // Station
              7: { cellWidth: 15 }, // Purchase Date
              8: { cellWidth: 15 }, // Issue Date
              9: { cellWidth: 12 }, // Condition
              10: { cellWidth: 20 }, // Operating System
              11: { cellWidth: 12 }, // RAM
              12: { cellWidth: 15 }, // Processor
              13: { cellWidth: 15 }, // Storage
              14: { cellWidth: 12 }  // Cost
            },
            bodyStyles: {
              fontStyle: 'bold',
            },
          });

          console.log('PDF generated successfully');
          doc.save('IT_Assets_Laptops_Report.pdf');
        };
      },
      error: (err) => {
        console.error('Failed to fetch laptop data', err);
        console.error('Error details:', err.status, err.statusText, err.message);
        alert('Failed to fetch laptop data. Please check the console for details.');
      }
    });
  }

  downloadMaintenance() {
    console.log('=== MAINTENANCE PDF DEBUG START ===');
    console.log('Starting downloadMaintenance()...');
    console.log('Calling maintenance service with endpoint: /maintenance/all');
    
    // Use the direct maintenance endpoint since we know it works
    this.maintenanceService.getAllMaintenance().subscribe({
      next: (maintenanceList) => {
        console.log('=== MAINTENANCE DATA RECEIVED ===');
        console.log('Maintenance data received:', maintenanceList);
        console.log('Data type:', typeof maintenanceList);
        console.log('Is array:', Array.isArray(maintenanceList));
        console.log('Number of maintenance records:', maintenanceList ? maintenanceList.length : 0);
        console.log('Raw response:', JSON.stringify(maintenanceList, null, 2));
        
        if (!maintenanceList || maintenanceList.length === 0) {
          console.warn('❌ No maintenance records found');
          alert('No maintenance records found in the system. Check console for details.');
          return;
        }
        
        // Generate PDF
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
          const subtitle = 'Maintenance Information Report';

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
            'Maintenance ID',
            'Type',
            'Description',
            'Scheduled Date',
            'Completed Date',
            'Status',
            'Priority',
            'Notes'
          ];

          const rows: any[][] = [];
          maintenanceList.forEach((maintenance: any) => {
            const row = [
              maintenance.id || 'N/A',
              maintenance.maintenanceType || 'N/A',
              maintenance.description || 'N/A',
              maintenance.scheduledDate ? this.formatDate(maintenance.scheduledDate) : 'N/A',
              maintenance.completedDate ? this.formatDate(maintenance.completedDate) : 'N/A',
              maintenance.status || 'N/A',
              maintenance.priority || 'N/A',
              maintenance.notes || 'N/A'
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
              0: { cellWidth: 15 }, // Maintenance ID
              1: { cellWidth: 15 }, // Type
              2: { cellWidth: 30 }, // Description
              3: { cellWidth: 20 }, // Scheduled Date
              4: { cellWidth: 20 }, // Completed Date
              5: { cellWidth: 15 }, // Status
              6: { cellWidth: 12 }, // Priority
              7: { cellWidth: 25 }  // Notes
            },
            bodyStyles: {
              fontStyle: 'bold',
            },
          });

          doc.save('Maintenance_Report.pdf');
        };
      },
      error: (err) => {
        console.error('Failed to fetch maintenance data:', err);
        console.error('Error details:', err.status, err.statusText, err.message);
        alert('Failed to fetch maintenance data. Please check the console for details.');
      }
    });
  }

  private tryLaptopsWithMaintenance() {
    console.log('=== ENDPOINT 2 RESULT ===');
    console.log('Trying to get laptops with maintenance...');
    this.laptopService.getAllLaptopWithMaintenance().subscribe({
      next: (laptopsWithMaintenance) => {
        console.log('Laptops with maintenance received:', laptopsWithMaintenance);
        console.log('Data type:', typeof laptopsWithMaintenance);
        console.log('Is array:', Array.isArray(laptopsWithMaintenance));
        console.log('Number of laptops with maintenance:', laptopsWithMaintenance ? laptopsWithMaintenance.length : 0);
        console.log('Raw response:', JSON.stringify(laptopsWithMaintenance, null, 2));
        
        if (!laptopsWithMaintenance || laptopsWithMaintenance.length === 0) {
          console.warn('❌ No laptops with maintenance found');
          console.log('=== DEBUG SUMMARY ===');
          console.log('Both endpoints returned no data. Possible issues:');
          console.log('1. No maintenance records exist in the database');
          console.log('2. API endpoints are not implemented');
          console.log('3. Authentication/authorization issues');
          console.log('4. Wrong API base URL');
          console.log('Testing basic laptop endpoint to verify API connectivity...');
          
          // Test basic laptop endpoint to see if API is working
          this.laptopService.getAllLaptops().subscribe({
            next: (allLaptops) => {
              console.log('✅ Basic laptop endpoint works. Found', allLaptops ? allLaptops.length : 0, 'laptops');
              console.log('This confirms API connectivity is working.');
            },
            error: (laptopErr) => {
              console.error('❌ Basic laptop endpoint also failed:', laptopErr);
              console.log('This suggests a general API connectivity issue.');
            }
          });
          
          alert('No maintenance data available. Both endpoints returned no data. Check console for detailed debugging information.');
          return;
        }

        // Generate PDF from laptops with maintenance data
        this.generateMaintenancePDFFromLaptops(laptopsWithMaintenance);
      },
      error: (err) => {
        console.error('Failed to fetch laptops with maintenance', err);
        console.error('Error details:', err.status, err.statusText, err.message);
        alert('Failed to fetch maintenance data. Please check the console for details.');
      }
    });
  }

  private generateMaintenancePDFFromLaptops(laptopsWithMaintenance: any[]) {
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
      const subtitle = 'Laptops with Maintenance Information Report';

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
        'Laptop ID',
        'Serial Number',
        'Model',
        'Manufacturer',
        'Status',
        'Last Maintenance Date',
        'Maintenance Notes'
      ];

      const rows: any[][] = [];
      laptopsWithMaintenance.forEach((laptop: any, index: number) => {
        console.log(`Processing laptop with maintenance ${index + 1}:`, laptop);
        
        const row = [
          laptop.id || 'N/A',
          laptop.serialNumber || 'N/A',
          laptop.model || 'N/A',
          laptop.manufacturer || 'N/A',
          laptop.status || 'N/A',
          laptop.lastMaintenanceDate ? this.formatDate(laptop.lastMaintenanceDate) : 'N/A',
          laptop.notes || 'N/A'
        ];
        rows.push(row);
      });

      console.log('Generated rows for PDF:', rows.length);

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
          0: { cellWidth: 15 }, // Laptop ID
          1: { cellWidth: 20 }, // Serial Number
          2: { cellWidth: 20 }, // Model
          3: { cellWidth: 20 }, // Manufacturer
          4: { cellWidth: 15 }, // Status
          5: { cellWidth: 20 }, // Last Maintenance Date
          6: { cellWidth: 30 }  // Maintenance Notes
        },
        bodyStyles: {
          fontStyle: 'bold',
        },
      });

      console.log('PDF generated successfully from laptops with maintenance');
      doc.save('Laptops_With_Maintenance_Report.pdf');
    };
  }
// ... existing code ...




  

  downloadlicence() {
    this.licenceService.getAllLicenses().subscribe({
      next: (licenses) => {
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
          const subtitle = 'ITC License Information Report';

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
            'License Name',
            'License Key',
            'Status',
            'Type',
            'Expiry Date',
            'Seats',
            ' Serial Number',
            'Assigned To',
            'Department',
            'Station'
          ];

          const rows: any[][] = [];

          licenses.forEach((license: any) => {
            const row = [
              license.licenseName || 'N/A',
              license.licenseKey || 'N/A',
              license.status || 'N/A',
              license.licenseType || 'N/A',
              license.expiryDate ? this.formatDate(license.expiryDate) : 'N/A',
              license.numberOfSeats || 'N/A',
              license.laptopSerialNumber || 'N/A',
              license.laptopAssertType || 'N/A',
              license.department || 'N/A',
              license.station || 'N/A'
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
              0: { cellWidth: 25 }, // License Name
              1: { cellWidth: 20 }, // License Key
              2: { cellWidth: 15 }, // Status
              3: { cellWidth: 15 }, // Type
              4: { cellWidth: 20 }, // Expiry Date
              5: { cellWidth: 10 }, // Seats
              6: { cellWidth: 20 }, // Laptop Serial
              7: { cellWidth: 20 }, // Assigned To
              8: { cellWidth: 20 }, // Department
              9: { cellWidth: 20 }  // Station
            },
            bodyStyles: {
              fontStyle: 'bold',
            },
          });

          doc.save('License_Information_Report.pdf');
        };
      },
      error: (err) => {
        console.error('Failed to fetch licenses', err);
        // You might want to show a user-friendly error message here
      }
    });
  }

  downloadTotalAsset() {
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
      const subtitle = 'Total Asserts';

      doc.setFontSize(16);
      const pageWidth = doc.internal.pageSize.width;
      const titleX = (pageWidth - doc.getTextWidth(title)) / 2;
      doc.text(title, titleX, 20);

      doc.setFontSize(14);
      const subtitleX = (pageWidth - doc.getTextWidth(subtitle)) / 2;
      doc.text(subtitle, subtitleX, 30);

      // doc.setFontSize(12);
      // const stationNameX = (pageWidth - doc.getTextWidth(stationName)) / 2;
      // doc.text(stationName, stationNameX, 38);
      //ok
      const footerText = 'World class justice system @ 2024';
      doc.setFontSize(10);
      const footerTextX = (pageWidth - doc.getTextWidth(footerText)) / 2;
      const footerTextY = doc.internal.pageSize.height - 10;

      doc.text(footerText, footerTextX, footerTextY);

      const columns = [
        'Date',
        'Initial Remarks',
        'Asset',
        'Serial No',
        'Invoice No',
        'Location',
        'Asset Type',
      ];

      const rows: any[][] = [];

      this.totalAssertsList.forEach((item: any) => {
        let inspectionsText = '-';
        if (item.inspections && item.inspections.length > 0) {
          inspectionsText = item.inspections
            .map(
              (inspection: {
                date: string | number | Date;
                remarks: any;
                lastModifiedBy: any;
              }) =>
                `Date: ${this.formatDate(inspection.date)}\nRemarks: ${
                  inspection.remarks
                }\nLast Modified By: ${inspection.lastModifiedBy}\n`
            )
            .join('\n\n');
        }

        const row = [
          this.formatDate(item.date),
          item.initialRemarks,
          item.assetDisc,
          item.serialNumber,
          item.invoiceNumber,
          item.location,
          item.assertType,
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

      doc.save('Total_Asset_List.pdf');
    };
  }

  downloadUserAssertGroupedByStation() {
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
      const subtitle = 'ITC Asserts List Grouped By Stations';

      doc.setFontSize(18);
      const pageWidth = doc.internal.pageSize.width;
      const titleX = (pageWidth - doc.getTextWidth(title)) / 2;
      doc.text(title, titleX, 20);

      doc.setFontSize(14);
      const subtitleX = (pageWidth - doc.getTextWidth(subtitle)) / 2;
      doc.text(subtitle, subtitleX, 30);

      // Footer
      const footerText = 'World class justice system @ 2024';
      doc.setFontSize(10);
      const footerTextX = (pageWidth - doc.getTextWidth(footerText)) / 2;
      const footerTextY = doc.internal.pageSize.height - 10;
      doc.text(footerText, footerTextX, footerTextY);

      const columns = [
        'Date',
        'Initial Remarks',
        'Asset',
        'Serial No',
        'Invoice No',
        'Location',
        'Asset Type',
      ];

      let currentY = 45;

      this.userAssertsGroupedByStations.forEach((group: any) => {
        doc.setFontSize(12);
        doc.text('Station Name:  ' + group.name, 10, currentY);
        currentY += 4;

        const rows = group.asserts.map((item: any) => [
          this.formatDate(item.date),
          item.initialRemarks,
          item.assetDisc,
          item.serialNumber,
          item.invoiceNumber,
          item.location,
          item.assertType,
        ]);

        autoTable(doc, {
          startY: currentY,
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
          bodyStyles: {
            fontStyle: 'bold',
          },
          didDrawPage: function (data) {
            if (data.cursor) {
              currentY = data.cursor?.y + 10;
            }
          },
        });

        if (currentY > doc.internal.pageSize.height - 30) {
          doc.addPage();
          currentY = 20;
        }
      });

      doc.save('AssertList_By_Stations.pdf');
    };
  }

  getAllMovableAsserts() {
    this.statisticsService
      .getUserAssertsGroupedByStations('movable')
      .subscribe({
        next: (data: any) => {
          this.movableAssertsCount = data.totalAsserts;
          this.movableAssets = data.stationWiseAsserts;
          console.log(data, 'MOVABLE#############');
        },
        error: (error) => {
          console.error('Error fetching movable assert', error);
        },
      });
  }

  getLaptopCount() {
    console.log('Calling getLaptopCount()...');
    this.laptopService.getLaptopCount().subscribe({
      next: (count: number) => {
        console.log('API Response:', count);
        this.LaptopCount = count;
        console.log('Total laptops set to:', this.LaptopCount);
      },
      error: (error: any) => {
        console.error('Error fetching laptop count:', error);
        console.error('Error details:', error.status, error.statusText, error.message);
        this.LaptopCount = 0;
      },
    });
  }
  downloadMovableAsset() {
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
      const subtitle = 'Movable Asserts';

      doc.setFontSize(18);
      const pageWidth = doc.internal.pageSize.width;
      const titleX = (pageWidth - doc.getTextWidth(title)) / 2;
      doc.text(title, titleX, 20);

      doc.setFontSize(14);
      const subtitleX = (pageWidth - doc.getTextWidth(subtitle)) / 2;
      doc.text(subtitle, subtitleX, 30);

      // Footer
      const footerText = 'World class justice system @ 2024';
      doc.setFontSize(10);
      const footerTextX = (pageWidth - doc.getTextWidth(footerText)) / 2;
      const footerTextY = doc.internal.pageSize.height - 10;
      doc.text(footerText, footerTextX, footerTextY);

      const columns = [
        'Date',
        'Initial Remarks',
        'Asset',
        'Serial No',
        'Invoice No',
        'Location',
        'Asset Type',
      ];

      let currentY = 45;

      this.movableAssets.forEach((group: any) => {
        doc.setFontSize(12);
        doc.text('Station Name:  ' + group.name, 10, currentY);
        currentY += 4;

        const rows = group.asserts.map((item: any) => [
          this.formatDate(item.date),
          item.initialRemarks,
          item.assetDisc,
          item.serialNumber,
          item.invoiceNumber,
          item.location,
          item.assertType,
        ]);

        autoTable(doc, {
          startY: currentY,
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
          bodyStyles: {
            fontStyle: 'bold',
          },
          didDrawPage: function (data) {
            if (data.cursor) {
              currentY = data.cursor?.y + 10;
            }
          },
        });

        if (currentY > doc.internal.pageSize.height - 30) {
          doc.addPage();
          currentY = 20;
        }
      });

      doc.save('Movable_Asserts_By_Station.pdf');
    };
  }
  formatDate(inputDate: string | number | Date) {
    const dateObj = new Date(inputDate);
    const day = String(dateObj.getDate()).padStart(2, '0');
    const month = String(dateObj.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const year = dateObj.getFullYear();
    return `${day}/${month}/${year}`;
  }
  selectProvince(provinceName: string) {
    this.selectedProvince = provinceName;
    this.filteredAssets = [];
    this.selectedAssets = [];
    this.stations = []; // Reset stations

    // Find the province ID
    const selectedProvinceObj = this.provinces.find(
      (p) => p.name === provinceName
    );
    if (!selectedProvinceObj) {
      console.error('Province not found');
      return;
    }

    // Fetch stations for the selected province
    this.statisticsService
      .getStationsByProvince(selectedProvinceObj.id)
      .subscribe({
        next: (stations: Station[]) => {
          this.stations = stations;

          // Select the first station by default if stations exist
          if (stations.length > 0) {
            this.selectStation(stations[0]);
          }
        },
        error: (error) => {
          console.error('Error fetching stations', error);
          this.stations = []; // Ensure stations is an empty array on error
        },
      });
  }

  selectStation(station: Station | null) {
    this.selectedStation = station;
    this.filteredAssets = [];
    this.selectedAssets = [];
    this.currentPage = 0; // Reset to first page

    if (!station) {
      return;
    }

    // Fetch assets for the selected station with pagination
    this.statisticsService
      .getAssetsByStation(station.station_id, this.currentPage, this.pageSize)
      .subscribe({
        next: (response) => {
          this.filteredAssets = response.content;
          this.totalPages = response.totalPages;
          this.totalElements = response.totalElements;
        },
        error: (error) => {
          console.error('Error fetching assets', error);
          this.filteredAssets = [];
          this.totalPages = 0;
          this.totalElements = 0;
        },
      });
  }

  loadMoreAssets() {
    if (this.currentPage < this.totalPages - 1 && this.selectedStation) {
      this.currentPage++;
      this.statisticsService
        .getAssetsByStation(
          this.selectedStation.station_id,
          this.currentPage,
          this.pageSize
        )
        .subscribe({
          next: (response) => {
            this.filteredAssets = [...this.filteredAssets, ...response.content];
          },
          error: (error) => {
            console.error('Error loading more assets', error);
          },
        });
    }
  }

  changePageSize(size: number) {
    this.pageSize = size;
    if (this.selectedStation) {
      this.selectStation(this.selectedStation);
    }
  }

  onCourtSelect() {
    if (!this.selectedProvince) {
      this.filteredAssets = [];
      return;
    }

    // Find the province ID
    const selectedProvinceObj = this.provinces.find(
      (p) => p.name === this.selectedProvince
    );
    if (!selectedProvinceObj) {
      console.error('Province not found');
      this.filteredAssets = [];
      return;
    }

    // Fetch stations for the selected province
    this.statisticsService
      .getStationsByProvince(selectedProvinceObj.id)
      .subscribe({
        next: (stations: Station[]) => {
          this.stations = stations;

          // If you have a method to fetch assets by province, replace this with that method
          // For now, we'll reset filteredAssets and let the user select a specific station
          this.filteredAssets = [];
        },
        error: (error) => {
          console.error('Error fetching stations', error);
          this.filteredAssets = [];
        },
      });
  }

  isAssetSelected(asset: AssetItem) {
    return this.selectedAssets.some((a) => a.id === asset.id);
  }

  toggleAsset(asset: AssetItem) {
    const index = this.selectedAssets.findIndex((a) => a.id === asset.id);
    if (index === -1) {
      this.selectedAssets.push(asset);
    } else {
      this.selectedAssets.splice(index, 1);
    }
  }

  areAllAssetsSelected() {
    return (
      this.filteredAssets.length > 0 &&
      this.filteredAssets.every((asset) => this.isAssetSelected(asset))
    );
  }

  toggleAllAssets() {
    if (this.areAllAssetsSelected()) {
      this.selectedAssets = [];
    } else {
      this.selectedAssets = [...this.filteredAssets];
    }
  }

  confirmSelection() {
    console.log('Selected assets:', this.selectedAssets);
    this.closeDialog();
  }

  getTotalAssets(): number {
    return this.stationStats.stationItemStats.reduce(
      (total, station) => total + station.assetsStats.totalAsserts,
      0
    );
  }

  getAssetDistribution(): string {
    if (!this.stationStats || !this.stationStats.stationItemStats) {
      return '0%';
    }

    const totalFixedAssets = this.stationStats.stationItemStats.reduce(
      (sum, station) => sum + (station.assetsStats.totalFixedAsserts || 0),
      0
    );
    const totalCurrentAssets = this.stationStats.stationItemStats.reduce(
      (sum, station) => sum + (station.assetsStats.totalCurrentAsserts || 0),
      0
    );

    const totalAssets = totalFixedAssets + totalCurrentAssets;

    if (totalAssets === 0) {
      return '0%';
    }

    const fixedPercentage = ((totalFixedAssets / totalAssets) * 100).toFixed(1);
    const currentPercentage = (
      (totalCurrentAssets / totalAssets) *
      100
    ).toFixed(1);

    return `${fixedPercentage}% Fixed, ${currentPercentage}% Current`;
  }

  closeSummaryDialog() {
    this.summaryDialog.nativeElement.close();
  }

  getAssetIcon(type: string): string {
    const typeToIcon: { [key: string]: string } = {
      'Computer Equipment': 'fa-desktop',
      'Printing Equipment': 'fa-print',
      'Network Equipment': 'fa-network-wired',
      'Office Furniture': 'fa-chair',
      'Storage Equipment': 'fa-archive',
      Electronic: 'fa-plug',
      Furniture: 'fa-couch',
      // Add more mappings as needed
      default: 'fa-box',
    };

    return typeToIcon[type] || typeToIcon['default'];
  }

  removeAsset(asset: AssetItem): void {
    const index = this.selectedAssets.findIndex((a) => a.id === asset.id);
    if (index !== -1) {
      this.selectedAssets.splice(index, 1);
    }
  }

  onDialogClick(event: MouseEvent) {
    // Prevent the dialog from closing when clicking inside it
    event.stopPropagation();
  }
}
