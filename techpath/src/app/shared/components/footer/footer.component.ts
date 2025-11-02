import { ChangeDetectionStrategy, Component } from '@angular/core';

interface FooterLink {
  label: string;
  path: string | string[];
  fragment?: string;
}

interface SocialLink {
  label: string;
  icon: string;
  url: string;
}

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  readonly year = new Date().getFullYear();

  readonly navigation: FooterLink[] = [
    { label: 'Career Roadmaps', path: ['/home'], fragment: 'roadmaps' },
    { label: 'Compare Paths', path: ['/compare'] },
    { label: 'Resources', path: ['/resources'] },
    { label: 'About Us', path: ['/about'] },
    { label: 'Contact', path: ['/contact'] },
  ];

  readonly policies: FooterLink[] = [
    { label: 'Privacy Policy', path: ['/privacy'] },
    { label: 'Terms of Service', path: ['/terms'] },
  ];

  readonly socials: SocialLink[] = [
    { label: 'GitHub', icon: 'github', url: 'https://github.com/techpath' },
    { label: 'Twitter', icon: 'twitter', url: 'https://twitter.com/techpath' },
    { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/company/techpath' },
    { label: 'Email', icon: 'mail', url: 'mailto:hello@techpath.io' },
  ];
}
