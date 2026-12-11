import {
  EnvironmentProviders,
  inject,
  provideEnvironmentInitializer,
} from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { ICON_MAP } from '../constants/icon-map';

export function provideIcons(): EnvironmentProviders {
  return provideEnvironmentInitializer(() => {
    const sanitizer = inject(DomSanitizer);
    const iconRegistry = inject(MatIconRegistry);

    iconRegistry.setDefaultFontSetClass('material-symbols-outlined');

    for (const [name, svg] of Object.entries(ICON_MAP)) {
      const sanitized = sanitizer.bypassSecurityTrustHtml(svg);
      iconRegistry.addSvgIconLiteral(name, sanitized);
    }
  });
}
