import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LinesService } from 'src/app/service/lines.service';

export interface LineItem {
  id?: number;
  fullName: string;
  network: string;
  phoneNumber: string;
  status: 'ACTIVE' | 'INACTIVE';
}

@Component({
  selector: 'app-lines',
  templateUrl: './lines.component.html',
  styleUrls: ['./lines.component.css']
})
export class LinesComponent implements OnInit {
  form!: FormGroup;
  items: LineItem[] = [];
  editingItem: LineItem | null = null;
  displayDialog = false;
  networkOptions: { label: string; value: string }[] = [
    { label: 'Econet', value: 'Econet' },
    { label: 'NetOne', value: 'NetOne' }
  ];

  constructor(private fb: FormBuilder, private linesService: LinesService) {}

  ngOnInit(): void {
    console.log('LinesComponent initialized');
    this.form = this.fb.group({
      fullName: ['', [Validators.required, Validators.maxLength(100)]],
      network: ['', [Validators.required, Validators.maxLength(50)]],
      phoneNumber: ['', [Validators.required, Validators.maxLength(20)]],
      status: ['ACTIVE', [Validators.required]]
    });

    // Load from backend
    this.linesService.getAllLines().subscribe({
      next: (items) => {
        // Normalize any unexpected nulls
        this.items = (items || []).map(i => ({
          id: i.id,
          fullName: i.fullName ?? '',
          network: i.network ?? '',
          phoneNumber: i.phoneNumber ?? '',
          status: (i.status as 'ACTIVE' | 'INACTIVE') ?? 'ACTIVE'
        }));
      },
      error: () => {
        this.items = [];
      }
    });
  }

  openNew(): void {
    this.editingItem = null;
    this.form.reset({ status: 'ACTIVE' });
    this.displayDialog = true;
  }

  edit(item: LineItem): void {
    this.editingItem = item;
    this.form.reset(item);
    this.displayDialog = true;
  }

  delete(item: LineItem): void {
    this.items = this.items.filter(i => i !== item);
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value: LineItem = this.form.value;
    if (this.editingItem) {
      // Update locally for now; could call update endpoint when available
      Object.assign(this.editingItem, value);
      this.displayDialog = false;
      return;
    }

    this.linesService.createLine(value).subscribe({
      next: (created) => {
        this.items = [...this.items, created];
        this.displayDialog = false;
      },
      error: () => {
        // Fallback: close dialog without mutating items on failure
        this.displayDialog = false;
      }
    });
  }

  goback(): void {
    history.back();
  }

  exportToExcel(): void {
    if (!this.items || this.items.length === 0) {
      return;
    }
    // Build a CSV string for simple export (compatible with Excel)
    const headers = ['ID', 'Full Name', 'Network', 'Phone Number', 'Status'];
    const rows = this.items.map(i => [
      i.id ?? '',
      escapeCsv(i.fullName),
      escapeCsv(i.network),
      `\u200C${i.phoneNumber}`, // zero-width non-joiner to prevent Excel auto-formatting
      i.status
    ]);
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\r\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'lines.csv';
    link.click();
    URL.revokeObjectURL(url);

    function escapeCsv(value: string): string {
      if (value == null) return '';
      const needsQuotes = /[",\n]/.test(value);
      const escaped = value.replace(/"/g, '""');
      return needsQuotes ? `"${escaped}"` : escaped;
    }
  }
}



