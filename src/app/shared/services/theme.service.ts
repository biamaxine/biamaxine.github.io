import { isPlatformBrowser } from '@angular/common';
import {
  computed,
  DOCUMENT,
  effect,
  inject,
  PLATFORM_ID,
  Service,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter, fromEvent } from 'rxjs';
import { isThemeMode, ThemeMode } from '../types/theme-mode.type';

@Service()
export class ThemeService {
  private readonly STORAGE_KEY = 'APP_THEME_MODE';
  private readonly DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';
  private readonly IS_BROWSER = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly document = inject(DOCUMENT);

  private readonly _mode = signal<ThemeMode>(this.getInitialMode());
  readonly mode = this._mode.asReadonly();

  readonly isDarkMode = computed(() => this._mode() === 'dark');
  readonly isLightMode = computed(() => this._mode() === 'light');

  constructor() {
    effect(() => {
      const mode = this._mode();
      if (this.IS_BROWSER) {
        const element = this.document.documentElement;
        element.classList.toggle('light-mode', mode === 'light');
      }
    });

    const view = this.document.defaultView;
    if (this.IS_BROWSER && view) {
      fromEvent<StorageEvent>(view, 'storage')
        .pipe(
          filter(({ key: k }) => k === null || k === this.STORAGE_KEY),
          takeUntilDestroyed(),
        )
        .subscribe(({ newValue: v }) =>
          this._mode.set(isThemeMode(v) ? v : this.getSystemMode()),
        );

      const mediaQuery = view.matchMedia(this.DARK_SCHEME_QUERY);
      fromEvent<MediaQueryListEvent>(mediaQuery, 'change')
        .pipe(
          filter(() => this.getSavedMode() === null),
          takeUntilDestroyed(),
        )
        .subscribe(({ matches }) => this._mode.set(matches ? 'dark' : 'light'));
    }
  }

  set(mode: ThemeMode): void {
    this._mode.set(mode);
    this.persistMode();
  }

  toggle() {
    this._mode.update(mode => (mode === 'dark' ? 'light' : 'dark'));
    this.persistMode();
  }

  private getInitialMode(): ThemeMode {
    const saved = this.getSavedMode();
    return saved ?? this.getSystemMode();
  }

  private getSystemMode(): ThemeMode {
    const view = this.document.defaultView;
    if (!this.IS_BROWSER || !view) return 'dark';
    return view.matchMedia(this.DARK_SCHEME_QUERY).matches ? 'dark' : 'light';
  }

  private getSavedMode(): ThemeMode | null {
    const view = this.document.defaultView;
    if (!this.IS_BROWSER || !view) return null;

    try {
      const saved = view.localStorage.getItem(this.STORAGE_KEY);
      return isThemeMode(saved) ? saved : null;
    } catch (err) {
      console.warn('Storage unavailable: ', err);

      return null;
    }
  }

  private persistMode(): void {
    const view = this.document.defaultView;
    if (!this.IS_BROWSER || !view) return;

    try {
      view.localStorage.setItem(this.STORAGE_KEY, this._mode());
    } catch (err) {
      console.warn('Storage unavailable: ', err);
    }
  }
}
