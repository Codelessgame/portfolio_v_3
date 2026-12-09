import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Header } from './header';
import { provideRouter } from '@angular/router';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render download link for only the full CV', () => {
    const links = Array.from(
      fixture.nativeElement.querySelectorAll('a.cv-download-btn')
    ) as HTMLAnchorElement[];

    expect(links.length).toBe(1);
    expect(links[0].getAttribute('href')).toMatch(/Stanislav_Ruzicka_CV\.pdf$/);
    expect(links[0].getAttribute('download')).toBe('Stanislav_Ruzicka_CV.pdf');
    expect(
      fixture.nativeElement.querySelector('a[download="Stanislav_Ruzicka_CV_Aldi.pdf"]')
    ).toBeNull();
  });
});
