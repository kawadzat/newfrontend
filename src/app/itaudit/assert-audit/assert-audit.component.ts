import { Component, OnInit } from '@angular/core';
import { AssertService } from 'src/app/service/assert.service';
import { ItauditService } from '../itaudit.service';

@Component({
  selector: 'app-assert-audit',
  templateUrl: './assert-audit.component.html',
  styleUrls: ['./assert-audit.component.css']
})


export class AssertAuditComponent  implements OnInit {
  

  logs: any[] = [];
  router: any;

  constructor(private asssvc: ItauditService) {}

  ngOnInit(): void {
    this.getAssertList();
  }
  exportPdf() {
    let cols = [
      { field: 'timestamp', header: 'Created Date' },
      { field: 'email', header: 'Performed By' },
      { field: 'actionType', header: 'Action Performed' },
      { field: 'description', header: 'Description' },

   
  ];

  let exportColumns = cols.map((col) => ({ title: col.header, dataKey: col.field }));
    import('jspdf').then((jsPDF) => {
        import('jspdf-autotable').then((x) => {
            const doc = new jsPDF.default('p', 'px', 'a4');
            (doc as any).autoTable(exportColumns, this.logs);
            doc.save('products.pdf');
        });
    });
}

  getAssertList() {
    this.asssvc.getLogs().subscribe((data: any) => {
      this.logs=data.content;
      console.log(this.logs)
    });
  }



  goback(){this.router.navigateByUrl('/Dashboard')}

}
