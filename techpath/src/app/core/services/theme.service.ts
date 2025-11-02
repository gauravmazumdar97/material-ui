import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

type ThemeMode = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'techpath-theme-preference';
  private readonly theme$ = new BehaviorSubject<ThemeMode>(this.resolveInitialTheme());

  constructor(@Inject(DOCUMENT) private readonly document: Document) {
    this.applyTheme(this.theme$.value);
  }

  get themeChanges$(): Observable<ThemeMode> {
    return this.theme$.asObservable();
  }

  get currentTheme(): ThemeMode {
    return this.theme$.value;
  }

  toggleTheme(): void {
    const nextTheme: ThemeMode = this.theme$.value === 'dark' ? 'light' : 'dark';
    this.setTheme(nextTheme);
  }

  setTheme(theme: ThemeMode): void {
    this.theme$.next(theme);
    this.applyTheme(theme);
    try {
      localStorage.setItem(this.storageKey, theme);
    } catch {
      // ignore storage errors (private browsing, etc.)
    }
  }

  private resolveInitialTheme(): ThemeMode {
    try {
      const cached = localStorage.getItem(this.storageKey) as ThemeMode | null;
      if (cached === 'dark' || cached === 'light') {
        return cached;
      }
    } catch {
      // ignore storage errors
    }

    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  private applyTheme(theme: ThemeMode): void {
    const root = this.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }
}
