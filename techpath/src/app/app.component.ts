import { AfterViewInit, ChangeDetectionStrategy, Component } from '@angular/core';
import AOS from 'aos';

import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements AfterViewInit {
  constructor(private readonly themeService: ThemeService) {}

  ngAfterViewInit(): void {
    this.themeService.setTheme(this.themeService.currentTheme);
    AOS.init({
      once: true,
      offset: 120,
      duration: 650,
      easing: 'ease-out-cubic',
    });
  }
}
