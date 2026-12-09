import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CvHub } from './cv-hub';

describe('CvHub', () => {
  let component: CvHub;
  let fixture: ComponentFixture<CvHub>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvHub],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CvHub);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render download links for both the full CV and Aldi CV', () => {
    const downloadLinks = Array.from(
      fixture.nativeElement.querySelectorAll('a[download]')
    ) as HTMLAnchorElement[];

    expect(downloadLinks.length).toBe(2);
    expect(downloadLinks[0].getAttribute('href')).toMatch(/Stanislav_Ruzicka_CV\.pdf$/);
    expect(downloadLinks[0].getAttribute('download')).toBe('Stanislav_Ruzicka_CV.pdf');
    expect(downloadLinks[1].getAttribute('href')).toMatch(/Stanislav_Ruzicka_CV_Aldi\.pdf$/);
    expect(downloadLinks[1].getAttribute('download')).toBe('Stanislav_Ruzicka_CV_Aldi.pdf');
  });
});
