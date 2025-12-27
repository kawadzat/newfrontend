import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { debounceTime, throttleTime } from 'rxjs';
import { PageEvent } from 'src/app/interface/appstates';
import { AssetItem } from 'src/app/model/asset-item';
import { AssetSearchCriteriaDTO } from 'src/app/model/asset-search-criteria-dto';
import { AssertService } from 'src/app/service/assert.service';

interface DropDownItem {
  label:string;
  id:string | number;
}

@Component({
  selector: 'app-search-assets',
  templateUrl: './search-assets.component.html',
  styleUrls: ['./search-assets.component.scss']
})
export class SearchAssetsComponent implements OnInit {

  first = 0;
  rows = 10;

  isSearchInProgress = false;
  searchCriteriaFormGroup = new FormGroup({
    assetDisc: new FormControl(),
    assetNumber: new FormControl(),
    invoiceNumber: new FormControl(),
    location: new FormControl(),
    officeLocation: new FormControl(),
    assetType: new FormControl<string|null>(null),
    intialRemarks: new FormControl<string|null>(null),
    date: new FormControl()
  });

  searchResult: AssetItem[] = [];
  totalResults = 0;

  assetTypeList: DropDownItem[] = [
    { label: 'Current', id: 1 },
    { label: 'Fixed', id: 2 },
  ];
  remarksList: DropDownItem[] = [
    { label: 'New', id: 1 },
    { label: 'Used', id: 2 },
  ];
  inspectionremarksList: DropDownItem[] = [
    { label: 'Good', id: 1 },
    { label: 'Bad', id: 2 },
  ];

  constructor(
    private assetService: AssertService,
  ) {

  }
  ngOnInit(): void {
    this.onFormChange();
    this.searchAssert();
  }


  onFormChange() {
    this.searchCriteriaFormGroup.valueChanges.pipe(
      debounceTime(1500)
    ).subscribe({
      next: (res) => {
        this.searchAssert();
      }
    })
  }

  searchAssert() {
    const criteria = new AssetSearchCriteriaDTO()
    criteria.assetDisc = this.searchCriteriaFormGroup.value.assetDisc ?? null;
    criteria.assetNumber = this.searchCriteriaFormGroup.value.assetNumber ?? null;
    criteria.invoiceNumber = this.searchCriteriaFormGroup.value.invoiceNumber ?? null;
    criteria.location = this.searchCriteriaFormGroup.value.location ?? null;
    criteria.date = this.searchCriteriaFormGroup.value.date ?? null;
    criteria.assetType = this.searchCriteriaFormGroup.value.assetType ?? null;
    criteria.initialRemarks = this.searchCriteriaFormGroup.value.intialRemarks ?? null;
    criteria.limit = this.rows;
    criteria.offset = this.first;
    this.assetService.searchAssets(criteria).subscribe({
      next: (res) => {
        // TODO :  fix this type issue later
        this.searchResult = res.content;
        this.totalResults = res.totalElements;
        this.rows = res.numberOfElements;


      }
    })
  }



  exportPdf() {
    if(this.totalResults === 0){
      alert('no data there to print')
    }
    this.downloadPdf();
  }
  formatDate(inputDate: string | number | Date) {
    const dateObj = new Date(inputDate);
    const day = String(dateObj.getDate()).padStart(2, '0');
    const month = String(dateObj.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const year = dateObj.getFullYear();
    return `${day}/${month}/${year}`;
  }
  downloadPdf() {
    const doc = new jsPDF();

    // Logo image setup
    const logoImg = new Image();
    logoImg.src = 'assets/img/logo.png'; // Update this path to your logo image
    logoImg.onload = () => {
      // Add logo to PDF
      const logoWidth = 20;
      const logoHeight = 20;
      const logoX = 10;
      const logoY = 8; // Move logo a bit higher
      doc.addImage(logoImg, 'PNG', logoX, logoY, logoWidth, logoHeight);

      // Add title
      const title = 'Judicial Service Commission';
      const subtitle = 'Asset List';

      doc.setFontSize(16);
      const pageWidth = doc.internal.pageSize.width;
      const titleX = (pageWidth - doc.getTextWidth(title)) / 2;
      doc.text(title, titleX, 20); // Position title lower than the logo

      // Add subtitle below title
      doc.setFontSize(14);
      const subtitleX = (pageWidth - doc.getTextWidth(subtitle)) / 2;
      doc.text(subtitle, subtitleX, 30);

      // Define columns and map data for the table
      const columns = [
        'Date',
        'Initial Remarks',
        'Asset',
        'Serial No',
        'Invoice No',
        'Location',
        'Asset Type',
        'Prepared By',
      ];
      const rows = this.searchResult.map((item) => [
        this.formatDate(item.date),
        item.initialRemarks,
        item.assetDisc,
        item.serialNumber,
        item.invoiceNumber,
        item.location,
        item.assertType,
        `${item.preparedBy.firstName} ${item.preparedBy.lastName}`,
      ]);

      // Create the table with autoTable, and add space between the header and table
      autoTable(doc, {
        startY: 40, // Start the table further down to create space after header
        head: [columns],
        body: rows,
        theme: 'grid',
        styles: {
          fontSize: 10,
          cellPadding: 3,
        },
        headStyles: {
          fillColor: [22, 160, 133], // Custom header color
        },
        alternateRowStyles: {
          fillColor: [240, 240, 240],
        },
      });

      // Save the PDF
      doc.save('Asset_List.pdf');
    };
  }


  onPageChange($event: PageEvent) {
    this.first = $event.first;
    this.searchAssert();
  }

}
