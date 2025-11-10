import { Component } from '@angular/core';
import { BusinessCardService } from '../../services/business-card.service';

@Component({
  selector: 'app-import-cards',
  templateUrl: './import-cards.component.html'
})
export class ImportCardsComponent {
  file: File | null = null;
  preview: any[] = [];
  errorMsg = '';
  loading = false;

  constructor(private svc: BusinessCardService) {}

  onFileSelected(event: any) {
    this.file = event.target.files?.[0] ?? null;
    this.preview = [];
    this.errorMsg = '';
  }

  upload() {
    if (!this.file) { this.errorMsg = "Select a CSV or XML file."; return; }

    const ext = this.file.name.split('.').pop()?.toLowerCase();
    if (ext !== 'csv' && ext !== 'xml') {
      this.errorMsg = "Only CSV or XML allowed.";
      return;
    }

    this.loading = true;

    const req$ = ext === 'csv'
      ? this.svc.importCsv(this.file)
      : this.svc.importXml(this.file);

    req$.subscribe({
      next: (rows: any[]) => {
        this.preview = rows;
        this.loading = false;
      },
      error: (err: any) => {
        this.errorMsg = err?.error ?? "Import failed.";
        this.loading = false;
      }
    });
  }

saveAll() {
  if (this.preview.length === 0) return;

  this.loading = true;

  this.svc.saveBulk(this.preview).subscribe({
    next: (res: any) => {
      alert(res?.message ?? "Saved successfully");
      this.preview = [];
      this.file = null;
      this.loading = false;
    },
    error: (err: any) => {
      const msg = 
        typeof err.error === 'string'
          ? err.error
          : err.error?.message
          ?? 'Save failed';

      alert(msg);
      this.loading = false;
    }
  });
}



  clear() {
    this.file = null;
    this.preview = [];
    this.errorMsg = '';
  }

  qrFile: File | null = null;

onQrFileSelected(event: any) {
  this.qrFile = event.target.files?.[0] ?? null;
}

uploadQr() {
  if (!this.qrFile) return;

  this.loading = true;

  this.svc.importQr(this.qrFile).subscribe({
    next: (card: any) => {
      this.preview = [card];
      this.loading = false;
    },
    error: (err: any) => {
      alert(
        typeof err.error === 'string'
          ? err.error
          : err.error?.message ?? 'QR import failed'
      );
      this.loading = false;
    }
  });
}

}
