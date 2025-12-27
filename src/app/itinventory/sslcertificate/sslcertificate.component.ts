import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SslCertificate } from 'src/app/interface/sslcertificate.interface';
import { SslCertificateService } from 'src/app/service/sslcertificate.service';
import { NotificationService } from 'src/app/service/notification.service';
import { NotificationType } from 'src/app/enum/notification-type.enum';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { saveAs } from 'file-saver';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-sslcertificate',
  templateUrl: './sslcertificate.component.html'
})
export class SSLCertificateComponent implements OnInit {
  certificates: SslCertificate[] = [];
  filteredCertificates: SslCertificate[] = [];
  searchTerm = '';
  showAddModal = false;
  showEditModal = false;
  selectedCertificate: SslCertificate | null = null;
  isLoading = false;
  certForm: FormGroup;

  constructor(private sslService: SslCertificateService, private fb: FormBuilder, private notify: NotificationService, private messageService: MessageService) {
    this.certForm = this.fb.group({
      domainName: ['', Validators.required],
      plan: [''],
      validity: [''],
      vendor: [''],
      supplier: [''],
      purchaseDate: ['', Validators.required],
      expiryDate: ['', Validators.required],
      certificateSerialNumber: [''],
      notes: ['']
    });
  }

  ngOnInit(): void {
    this.loadCertificates();
  }

  loadCertificates(): void {
    this.isLoading = true;
    this.sslService.getAll().subscribe({
      next: (data) => {
        console.log('SSL Certificates loaded:', data);
        this.certificates = Array.isArray(data) ? data : [];
        // Ensure newest entries appear first (by highest id)
        this.certificates.sort((a, b) => b.id - a.id);
        this.filteredCertificates = this.certificates.slice();
        this.isLoading = false;
      },
      error: () => {
        console.error('Failed to load SSL certificates');
        this.certificates = [];
        this.filteredCertificates = [];
        this.isLoading = false;
      }
    });
  }

  applyFilter(): void {
    const q = this.searchTerm.trim().toLowerCase();
    if (!q) {
      // Keep the same newest-first order when clearing search
      this.filteredCertificates = this.certificates.slice();
      return;
    }
    this.filteredCertificates = this.certificates.filter(c =>
      (c.domainName || '').toLowerCase().includes(q) ||
      (c.vendor || '').toLowerCase().includes(q) ||
      (c.certificateSerialNumber || '').toLowerCase().includes(q)
    );
    // Maintain newest-first order in filtered results
    this.filteredCertificates.sort((a, b) => b.id - a.id);
  }

  goback(): void {
    // mirror other components
    (window as any).location.href = '/itinventory';
  }

  openAddModal(): void {
    this.showAddModal = true;
  }

  closeAddModal(): void {
    this.showAddModal = false;
    this.certForm.reset();
  }

  submitCertificate(): void {
    if (this.certForm.invalid) return;
    this.isLoading = true;
    const payload: Partial<SslCertificate> = {
      ...this.certForm.value,
    };
    this.sslService.create(payload).subscribe({
      next: (created) => {
        console.log('Certificate created:', created);
        this.certificates = [created, ...this.certificates];
        this.applyFilter();
        this.closeAddModal();
        this.notify.notify(NotificationType.SUCCESS, 'SSL certificate created successfully');
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'SSL certificate created successfully' });
        this.isLoading = false;
      },
      error: () => {
        this.notify.notify(NotificationType.ERROR, 'Failed to create SSL certificate');
        this.isLoading = false;
      }
    });
  }

  openEditModal(certificate: SslCertificate): void {
    this.selectedCertificate = certificate;
    this.showEditModal = true;
    this.certForm.reset({
      domainName: certificate.domainName || '',
      plan: certificate.plan || '',
      validity: certificate.validity || '',
      vendor: certificate.vendor || '',
      supplier: certificate.supplier || '',
      purchaseDate: certificate.purchaseDate ? new Date(certificate.purchaseDate) : '',
      expiryDate: certificate.expiryDate ? new Date(certificate.expiryDate) : '',
      certificateSerialNumber: certificate.certificateSerialNumber || '',
      notes: certificate.notes || ''
    });
  }

  closeEditModal(): void {
    this.showEditModal = false;
    this.selectedCertificate = null;
    this.certForm.reset();
  }

  submitEdit(): void {
    if (!this.selectedCertificate || this.certForm.invalid) return;
    const id = this.selectedCertificate.id;
    const payload: Partial<SslCertificate> = { ...this.certForm.value };
    this.sslService.update(id, payload).subscribe({
      next: (updated) => {
        const idx = this.certificates.findIndex(c => c.id === id);
        if (idx > -1) this.certificates[idx] = { ...this.certificates[idx], ...updated } as SslCertificate;
        this.applyFilter();
        this.closeEditModal();
        this.notify.notify(NotificationType.SUCCESS, 'SSL certificate updated successfully');
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'SSL certificate updated successfully' });
      },
      error: () => {
        this.notify.notify(NotificationType.ERROR, 'Failed to update SSL certificate');
      }
    });
  }

  deleteCertificate(certificate: SslCertificate): void {
    const confirmed = window.confirm(`Delete SSL certificate for domain "${certificate.domainName}"?`);
    if (!confirmed) return;
    this.sslService.delete(certificate.id).subscribe({
      next: () => {
        this.certificates = this.certificates.filter(c => c.id !== certificate.id);
        this.applyFilter();
        this.notify.notify(NotificationType.SUCCESS, 'SSL certificate deleted successfully');
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'SSL certificate deleted successfully' });
      },
      error: () => {
        this.notify.notify(NotificationType.ERROR, 'Failed to delete SSL certificate');
      }
    });
  }

  exportToExcel(): void {
    const exportData = this.filteredCertificates.map(c => ({
      Domain: c.domainName,
      Category: c.category,
      Plan: c.plan,
      Validity: c.validity,
      Vendor: c.vendor,
      Supplier: c.supplier,
      'Purchase Date': c.purchaseDate ? new Date(c.purchaseDate).toLocaleDateString() : '',
      'Expiry Date': c.expiryDate ? new Date(c.expiryDate).toLocaleDateString() : '',
      'Serial Number': c.certificateSerialNumber,
      Notes: c.notes,
    }));
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'SSL Certificates');
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    saveAs(blob, 'ssl-certificates.xlsx');
  }

  exportToPDF(): void {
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
      const subtitle = 'SSL Certificates Report';

      doc.setFontSize(16);
      const pageWidth = doc.internal.pageSize.width;
      const titleX = (pageWidth - doc.getTextWidth(title)) / 2;
      doc.text(title, titleX, 20);

      doc.setFontSize(14);
      const subtitleX = (pageWidth - doc.getTextWidth(subtitle)) / 2;
      doc.text(subtitle, subtitleX, 30);

      // meta info
      doc.setFontSize(10);
      const dateText = `Generated on: ${new Date().toLocaleDateString()}`;
      const totalText = `Total Records: ${this.filteredCertificates.length}`;
      doc.text(dateText, 10, 40);
      doc.text(totalText, 10, 45);

      // table
      const columns = [
        'Domain', 'Category', 'Plan', 'Validity', 'Vendor', 'Supplier',
        'Purchase Date', 'Expiry Date', 'Serial Number', 'Notes'
      ];
      const rows = this.filteredCertificates.map(c => [
        c.domainName || '',
        c.category || '',
        c.plan || '',
        c.validity || '',
        c.vendor || '',
        c.supplier || '',
        c.purchaseDate ? new Date(c.purchaseDate).toLocaleDateString() : '',
        c.expiryDate ? new Date(c.expiryDate).toLocaleDateString() : '',
        c.certificateSerialNumber || '',
        c.notes || ''
      ]);

      autoTable(doc, {
        startY: 50,
        head: [columns],
        body: rows,
        theme: 'grid',
        styles: { fontSize: 8, cellPadding: 3 },
        headStyles: { fillColor: [22, 160, 133], fontStyle: 'bold' },
        alternateRowStyles: { fillColor: [240, 240, 240] },
      });

      // footer
      const footerText = 'World class justice system @ 2024';
      doc.setFontSize(10);
      const footerTextX = (pageWidth - doc.getTextWidth(footerText)) / 2;
      const footerTextY = doc.internal.pageSize.height - 10;
      doc.text(footerText, footerTextX, footerTextY);

      doc.save('ssl-certificates.pdf');
    };
  }
}