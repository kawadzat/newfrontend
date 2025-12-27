import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';
import { registerables } from 'node_modules/chart.js';
import Chart from 'chart.js/auto';
import { StatisticsService } from './statistics.service';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { Router } from '@angular/router';
import { AssertService } from '../service/assert.service';
import { AssetSearchCriteriaDTO } from '../model/asset-search-criteria-dto';
import { TaskService } from '../task/task.service';

Chart.register(...registerables);
interface AssetStat {
  name: string;
  total: number;
}

interface Station {
  id: number;
  name: string;
}

interface StationAssetStats {
  totalAsserts: number;
  totalFixedAsserts: number;
  totalCurrentAsserts: number;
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
  stationItemStats: StationItemStat[];
}

@Component({
  selector: 'app-statistics',
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.css'],
})
export class StatisticsComponent implements OnInit, AfterViewInit {




  @Input() assetsStats: AssetStat;
  @Input() StationAssetStats: StationAssetStats



  @ViewChild('pieChart') pieChart: ElementRef;
  stats: any[] = [];
  statsmaster: any[] = [];
  masterAssetStats: any[] = [];
  stationStats: StationStatsResponse;
  stationasserts: any[];
  filterText: any;
  roles: any = localStorage.getItem('roles');
  selectedStation: any;
  stationAssetsDisplay: boolean = false;
  filteredAssets: AssetStat[] = [];
  searchQuery: any;

  constructor(private statisticsService: StatisticsService,private taskService:TaskService,
    private router: Router) {
     }
  ngAfterViewInit(): void {
    if (this.stationStats) {
      this.createPieChart();
    }
  }

  exportPdf() {
    this.downloadPdf();
  }



  




  downloadPdf() {
    this.statisticsService.downloadPdf().subscribe(
      (pdfBlob: Blob) => {
        const url = window.URL.createObjectURL(pdfBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'assetStat.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      },
      (error) => {
        console.error('Error downloading PDF', error);
      }
    );
  }

  isStatsFetched: boolean;
  stationsStatMaster: any[] = [];
  stationsStat: any[] = [];
  searchTerm: string = ""
  ngOnInit(): void {
    this.getAllStats();
    this.getAllStationStats();

    // this.RenderChart();
  }

  onStationChange() {
    console.log(this.selectedStation);
    // if (this.selectedStation === 'Choose a station'||this.selectedStation==="") {
    //   this.filteredAssets = this.aggregateAllAssets();
    // } else {
    const selectedStationData = this.stationStats?.stationItemStats.find(
      (station) => station.name === this.selectedStation
    );
    if (selectedStationData) {
      this.filteredAssets = selectedStationData.assetsStats.assetsStats.map(
        (asset) => ({
          name: asset.name,
          total: asset.total,
        })
      );
      // }
    }
  }
  private aggregateAllAssets(): AssetStat[] {
    const allAssets = this.stationStats?.stationItemStats.flatMap(
      (station) => station.assetsStats.assetsStats
    );
    return this.aggregateAssets(allAssets);
  }

  private aggregateAssets(assets: AssetStat[]): AssetStat[] {
    const aggregatedAssets = new Map<string, number>();

    assets.forEach((asset) => {
      const currentTotal = aggregatedAssets.get(asset.name) || 0;
      aggregatedAssets.set(asset.name, currentTotal + asset.total);
    });

    return Array.from(aggregatedAssets.entries()).map(([name, total]) => ({
      name,
      total,
    }));
  }
  getTotalAssetCount() {
    // return this.filteredAssets.reduce((total, asset) => total + asset.total, 0);
    return this.masterAssetStats && 'totalAsserts' in this.masterAssetStats
      ? this.masterAssetStats.totalAsserts
      : undefined;
  }
  getTotalFixedAssetCount() {
    // return this.filteredAssets.reduce((total, asset) => total + asset.total, 0);
    return this.masterAssetStats && 'totalFixedAsserts' in this.masterAssetStats
      ? this.masterAssetStats.totalFixedAsserts
      : undefined;
  }
  getTotalCurrentAssetCount() {
    // return this.filteredAssets.reduce((total, asset) => total + asset.total, 0);
    return this.masterAssetStats &&
      'totalCurrentAsserts' in this.masterAssetStats
      ? this.masterAssetStats.totalCurrentAsserts
      : undefined;
  }

  sortAssetsByCount(order: 'asc' | 'desc' = 'desc') {
    this.filteredAssets.sort((a, b) => {
      return order === 'asc' ? a.total - b.total : b.total - a.total;
    });
  }

  filterAssetsByName(searchTerm: string) {
    if (!searchTerm) {
      this.onStationChange(); // Reset to all assets for the selected station
    } else {
      this.filteredAssets = this.filteredAssets.filter((asset) =>
        asset.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
  }

  getTopNAssets(n: number = 5): AssetStat[] {
    return [...this.filteredAssets]
      .sort((a, b) => b.total - a.total)
      .slice(0, n);
  }

  exportToCSV() {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'Asset,Count\n' +
      this.filteredAssets
        .map((asset) => `${asset.name},${asset.total}`)
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'asset_stats.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  // RenderChart(){
  //   const myChart=new Chart("piechart",{
  // type: 'bar',
  // data:{
  //   labels:["red"],
  //   datasets:[
  // label:'# of votes',
  // data:[13,3,4]

  //   ]
  // }

  //   })

  // }

  //table ok first

  // RenderChart() {
  //   const myChart = new Chart("piechart", {
  //     type: 'bar',
  //     data: {
  //       labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jn", "Jl", "Aug"],
  //       datasets: [{
  //         label: '# of votes',
  //         data: [13, 3, 4, 7, 7.6, 9, 10,],
  //         backgroundColor: 'rgba(255, 99, 132, 0.2)',
  //         borderColor: 'rgba(255, 99, 132, 1)',
  //         borderWidth: 1
  //       }]
  //     },
  //     options: {
  //       scales: {
  //         y: {
  //           beginAtZero: true
  //         }
  //       }
  //     }
  //   });
  // }





  // RenderChart2() {
  //   const myChart = new Chart("piechart", {
  //     type: 'bar',
  //     data: {
  //       labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jn", "Jl", "Aug"],
  //       datasets: [{
  //         label: '# of votes',
  //         data: [13, 3, 4, 7, 7.6, 9, 10,],
  //         backgroundColor: 'rgba(255, 99, 132, 0.2)',
  //         borderColor: 'rgba(255, 99, 132, 1)',
  //         borderWidth: 1
  //       }]
  //     },
  //     options: {
  //       scales: {
  //         y: {
  //           beginAtZero: true
  //         }
  //       }
  //     }
  //   });
  // }



  getAllStats() {
    this.statisticsService.getStats().subscribe((data: any) => {
      this.stats = data.assetsStats;
      this.statsmaster = data.assetsStats;
      this.masterAssetStats = data;
    });
  }
  searchFilter() {
    const filteredAssets = this.statsmaster.filter(asset => {
      const assetName = asset.name.toLowerCase();
      return assetName.includes(this.searchTerm.toLowerCase());
    });

    this.stats = filteredAssets;
  }
  get getAllStations(): string[] {
    return [
      ...this.stationStats?.stationItemStats?.map((station) => station.name),
    ];
  }

  getAllStationStats() {
    this.statisticsService?.getStationStats().subscribe((data: any) => {
      console.log(data);
      this.stationStats = data;
      this.createPieChart();
      if (this.stationStats.totalStations > 0) {
        this.selectedStation = this.stationStats.stationItemStats[0].name;
        this.onStationChange();
      }
    });
  }

  getStatItems() {
    if (!this.isStatsFetched) {
      this.statisticsService.getAllStationStats().subscribe((data: any) => {
        this.stationsStatMaster = data.filter((station: { assetsList: string | any[]; }) => station.assetsList && station.assetsList.length > 0);
        this.stationsStat = data.filter((station: { assetsList: string | any[]; }) => station.assetsList && station.assetsList.length > 0);
      });
      this.isStatsFetched = true;
    }
    return this.stationsStat;
  }


  openAssetsModel(stationAsset: StationItemStat): any {
    this.selectedStation = stationAsset;
    this.stationAssetsDisplay = true;
    console.log(this.selectedStation)
  }

  closeAssetsModal() {
    this.stationAssetsDisplay = false;
  }


  //can we finish after 10 minutes he just or tomorro, ok bro wats up today, will do tomorrow, add 10 i will die of dedts bro, no bro
  //spread to next month but i will give you a payment plan, ok, but if you do low, I will work low ok, i understand. so its now how
  //much 75 +15 is it, yeah i think cool  tomorro

  onLogOut() {
    throw new Error('Method not implemented.');
  }

  createPieChart() {
    console.log(this.stationStats?.stationItemStats, this.stationStats);
    const stationLabel = this.stationStats?.stationItemStats.map(
      (station) => station.name
    );
    const stationData = this.stationStats?.stationItemStats.map(
      (station) => station.total
    );
    console.log(stationLabel, stationData);
    const numStations = this.stationStats?.stationItemStats.length;
    const bgColorsBasedonData = this.generateRandomColors(numStations);

    const ctx = document.getElementById('myPieChart') as HTMLCanvasElement;
    new Chart(ctx, {
      type: 'pie',
      data: {
        labels: stationLabel,
        datasets: [
          {
            data: stationData,
            backgroundColor: bgColorsBasedonData,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });
  }


  generateRandomColors(numColors: number): string[] {
    const colors: string[] = [];
    const saturation = 70; // Higher saturation for more vibrant colors
    const lightness = 50; // Mid-level lightness for balanced contrast

    // Generate distinct colors by rotating the hue
    for (let i = 0; i < numColors; i++) {
      const hue = Math.floor((i * (360 / numColors)) % 360); // Distribute hue evenly
      const color = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
      colors.push(color);
    }
    return colors;
  }


  goback() { this.router.navigateByUrl('/Dashboard') }



  //   createPieChart() {
  //     const labels = this.stationStats?.stationItemStats.map(station => station.name);
  //     const data = this.stationStats?.stationItemStats.map(station => station.total);

  //     const pieChart = new Chart(this.pieChart.nativeElement, {
  //       type: 'pie',
  //       data: {
  //         labels: labels,
  //         datasets: [{
  //           label: 'Asserts count',
  //           data: data,
  //           backgroundColor: [
  //             'rgba(255, 99, 132, 0.5)',
  //             'rgba(54, 162, 235, 0.5)',
  //             'rgba(255, 206, 86, 0.5)',
  //             'rgba(75, 192, 192, 0.5)',
  //             'rgba(153, 102, 255, 0.5)',
  //             'rgba(255, 159, 64, 0.5)'
  //           ],
  //           borderColor: [
  //             'rgba(255, 99, 132, 1)',
  //             'rgba(54, 162, 235, 1)',
  //             'rgba(255, 206, 86, 1)',
  //             'rgba(75, 192, 192, 1)',
  //             'rgba(153, 102, 255, 1)',
  //             'rgba(255, 159, 64, 1)'
  //           ],
  //           borderWidth: 1
  //         }]
  //       },
  //       options: {
  //         responsive: true,
  //         maintainAspectRatio: false
  //       }
  //     });
  //   }





  

}
