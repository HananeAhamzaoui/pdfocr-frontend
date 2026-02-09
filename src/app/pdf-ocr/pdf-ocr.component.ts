import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
} from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { OcrService } from '../service/ocr.service';

@Component({
  selector: 'app-pdf-ocr',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule, FormsModule],
  providers: [OcrService],
  templateUrl: './pdf-ocr.component.html',
  styleUrl: './pdf-ocr.component.css',
})
export class PdfOcrComponent {
  selectedFile!: File;
  selectedCompany = 'sanlam';
  loading = false;

  resultData: any = {};
  fullText: string = '';

  form!: FormGroup;

  currentStep = 0;
  steps: string[][] = [];

  constructor(private ocrService: OcrService) {}

  // ======================
  // FILE
  // ======================
  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  // ======================
  // UPLOAD
  // ======================
  upload() {
    if (!this.selectedFile) return;

    this.loading = true;

    this.ocrService.upload(this.selectedFile, this.selectedCompany).subscribe({
      next: (res: any) => {
        this.resultData = res.data?.data || res.data;
        this.fullText = res.data?.full_text || '';

        this.buildForm();
        this.buildSteps();

        this.loading = false;
      },
    });
  }

  // ======================
  // FORM BUILDER
  // ======================
  buildForm() {
    const group: any = {};

    Object.keys(this.resultData).forEach(section => {
      const sectionGroup: any = {};

      Object.keys(this.resultData[section]).forEach(field => {
        sectionGroup[field] = new FormControl(
          this.resultData[section][field]
        );
      });

      group[section] = new FormGroup(sectionGroup);
    });

    this.form = new FormGroup(group);
  }

  // ======================
  // STEPS
  // ======================
  buildSteps() {
    const sections = Object.keys(this.resultData);

    this.steps = [
      [sections[0]],
      sections[1] ? [sections[1]] : [],
      sections.length > 3 ? [sections[2], sections[3]] : [],
      ...sections.slice(4).map(s => [s]),
    ].filter(s => s.length);

    this.currentStep = 0;
  }

  nextStep() {
    if (this.currentStep < this.steps.length - 1) {
      this.currentStep++;
    }
  }

  prevStep() {
    if (this.currentStep > 0) {
      this.currentStep--;
    }
  }

  getKeys(obj: any) {
    return Object.keys(obj || {});
  }
}
