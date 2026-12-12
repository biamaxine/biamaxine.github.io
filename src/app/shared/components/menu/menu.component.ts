import { A11yModule } from '@angular/cdk/a11y';
import { NgTemplateOutlet } from '@angular/common';
import { Component, inject, signal, VERSION } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router';
import { version } from '~/package.json';
import { DisplayService } from '../../services/display.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  imports: [
    NgTemplateOutlet,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    A11yModule,
    RouterModule,
  ],
  selector: 'app-menu',
  styleUrl: './menu.component.scss',
  template: `
    <!-- OPTIONS -->
    <ng-template #templateOptions>
      @for (option of options(); track option.route) {
        <a
          [matButton]="router.isActive ? 'filled' : ''"
          [routerLink]="option.route"
          routerLinkActive
          #router="routerLinkActive"
          [routerLinkActiveOptions]="{ exact: option.route === '/' }"
          (click)="isOpen() && isOpen.set(false)"
        >
          {{ option.innerText }}
        </a>
      }
    </ng-template>

    <!-- LOGOTYPE -->
    <ng-template #templateLogotype>
      <a matButton routerLink="/" (click)="isOpen() && isOpen.set(false)"
        >.biamaxine</a
      >
    </ng-template>

    <!-- THEME BUTTON -->
    <ng-template #templateThemeButton>
      <button
        matIconButton
        (click)="theme.toggle()"
        aria-label="Alternar tema."
      >
        <mat-icon>
          {{ theme.isDarkMode() ? 'dark_mode' : 'light_mode' }}
        </mat-icon>
      </button>
    </ng-template>

    <ng-template #templateGitHub>
      <a
        matIconButton
        href="https://github.com/biamaxine/biamaxine.github.io"
        target="_blank"
        aria-label="Repositório no GitHub."
        rel="noopener"
      >
        <mat-icon svgIcon="github" />
      </a>
    </ng-template>

    <!-- DESKTOP/TV MENU -->
    @if (display.isTv() || display.isDesktop()) {
      <mat-toolbar>
        <ng-container [ngTemplateOutlet]="templateLogotype" />
        <span class="gap"></span>
        <ng-container [ngTemplateOutlet]="templateOptions" />
        <ng-container [ngTemplateOutlet]="templateThemeButton" />
        <ng-container [ngTemplateOutlet]="templateGitHub" />
      </mat-toolbar>
    }

    <!-- MOBILE/TABLET MENU -->
    @else {
      <button
        matIconButton
        class="sidenav-open"
        (click)="isOpen.set(true)"
        aria-label="Abrir menu."
        [attr.aria-expanded]="isOpen()"
      >
        <mat-icon>menu</mat-icon>
      </button>

      <nav
        class="sidenav"
        [class.closed]="!isOpen()"
        [inert]="!isOpen()"
        [cdkTrapFocus]="isOpen()"
        cdkTrapFocusAutoCapture
        tabindex="-1"
        (keydown.escape)="isOpen.set(false)"
      >
        <div class="sidenav-header">
          <ng-container [ngTemplateOutlet]="templateThemeButton" />
          <ng-container [ngTemplateOutlet]="templateLogotype" />
          <button
            matIconButton
            class="sidenav-close"
            (click)="isOpen.set(false)"
            aria-label="Fechar menu."
          >
            <mat-icon>menu_open</mat-icon>
          </button>
        </div>
        <span class="gap"></span>
        <ng-container [ngTemplateOutlet]="templateOptions" />
        <span class="gap"></span>
        <ng-container [ngTemplateOutlet]="templateGitHub" />
        <p>Project v{{ projectVersion }}</p>
        <p>Angular v{{ angularVersion }}</p>
      </nav>
    }
  `,
  host: {
    '(window:resize)': 'isOpen() && isOpen.set(false)',
  },
})
export class MenuComponent {
  protected readonly isOpen = signal(false);
  protected readonly options = signal([
    { innerText: 'sobre', route: '/' },
    { innerText: 'experiências', route: '/xps' },
    { innerText: 'projetos', route: '/projects' },
    { innerText: 'contatos', route: '/contacts' },
  ]).asReadonly();

  protected readonly display = inject(DisplayService);
  protected readonly theme = inject(ThemeService);

  protected readonly projectVersion = version;
  protected readonly angularVersion = VERSION.full;
}
