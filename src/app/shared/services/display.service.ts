import { BreakpointObserver } from '@angular/cdk/layout';
import { isPlatformBrowser } from '@angular/common';
import { computed, inject, PLATFORM_ID, Service, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { DISPLAY_MAP } from '../constants/display-map';
import { DisplayMode } from '../types/display-mode.type';

const ENTRIES = Object.entries(DISPLAY_MAP) as [
  keyof typeof DISPLAY_MAP,
  string,
][];

@Service()
export class DisplayService {
  private readonly IS_BROWSER = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly breakpointObserver = inject(BreakpointObserver);

  readonly mode = this.IS_BROWSER
    ? toSignal(
        this.breakpointObserver.observe(ENTRIES.map(([, v]) => v)).pipe(
          map(({ breakpoints }): DisplayMode => {
            for (const [k, v] of ENTRIES) if (breakpoints[v]) return k;
            return 'tv';
          }),
        ),
        { requireSync: true },
      )
    : signal<DisplayMode>('desktop').asReadonly();

  readonly isMobile = computed(() => this.mode() === 'mobile');
  readonly isTablet = computed(() => this.mode() === 'tablet');
  readonly isDesktop = computed(() => this.mode() === 'desktop');
  readonly isTv = computed(() => this.mode() === 'tv');
}
