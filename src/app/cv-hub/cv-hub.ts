import { PlatformLocation } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';

export interface CvDocument {
  id: string;
  tag: string;
  title: string;
  meta: string;
  description: string;
  filename: string;
}

@Component({
  selector: 'app-cv-hub',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './cv-hub.html',
  styleUrl: './cv-hub.css',
})
export class CvHub {
  private platformLocation = inject(PlatformLocation);

  private get normalizedBaseHref(): string {
    const base = this.platformLocation.getBaseHrefFromDOM() || '/';
    return base.endsWith('/') ? base : `${base}/`;
  }

  readonly cvs: CvDocument[] = [
    {
      id: '01',
      tag: 'FULL CV',
      title: 'Full Engineering CV',
      meta: '2 pages · Mechatronics, Embedded Systems, AI & Software',
      description: 'Complete CV covering education, work experience, engineering projects, technical skills, and volunteering.',
      filename: 'Stanislav_Ruzicka_CV.pdf',
    },
    {
      id: '02',
      tag: 'ALDI',
      title: 'Aldi Shop Picker CV',
      meta: '1 page · Tailored for Shop Picker / Order Picker at Aldi',
      description: 'Focused one-page CV highlighting warehouse picking, inventory work, customer service, and physical readiness.',
      filename: 'Stanislav_Ruzicka_CV_Aldi.pdf',
    },
  ];

  cvUrl(filename: string): string {
    return `${this.normalizedBaseHref}${filename}`;
  }
}
