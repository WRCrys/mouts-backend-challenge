import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmButton } from '@spartan-ng/helm/button';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgIcon, HlmIcon, HlmButton],
  template: `
    <header class="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur-sm">
      <div class="container mx-auto flex h-14 items-center justify-between px-4">

        <div class="flex items-center gap-6">
          <a routerLink="/sales" class="flex items-center gap-2 font-bold text-foreground">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
              <ng-icon hlm name="lucideCode" size="lg" class="text-white" />
            </div>
            <span class="text-sm tracking-tight">Mouts Challenger</span>
          </a>

          <nav class="flex items-center gap-1">
            <a
              routerLink="/sales"
              routerLinkActive="bg-accent text-accent-foreground font-medium"
              [routerLinkActiveOptions]="{ exact: false }"
              class="text-muted-foreground hover:text-foreground hover:bg-accent rounded-md px-3 py-1.5 text-sm transition-colors"
            >
              Sales
            </a>
            <a
              routerLink="/profile"
              routerLinkActive="bg-accent text-accent-foreground font-medium"
              class="text-muted-foreground hover:text-foreground hover:bg-accent rounded-md px-3 py-1.5 text-sm transition-colors"
            >
              Profile
            </a>
          </nav>
        </div>

        <div class="flex items-center gap-3">
          <div class="flex items-center gap-2">
            <div class="bg-violet-500 flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold text-primary-foreground select-none">
              {{ initial() }}
            </div>
            <span class="text-muted-foreground hidden text-sm sm:block">
              {{ authService.currentUser()?.name }}
            </span>
          </div>
          <button hlmBtn variant="ghost" size="sm" (click)="authService.logout()" class="flex gap-2">
            <ng-icon hlm name="lucideLogOut" size="sm" class="text-white" />
            Sign out
          </button>
        </div>

      </div>
    </header>
  `,
})
export class NavbarComponent {
  protected readonly authService = inject(AuthService);

  initial(): string {
    const name = this.authService.currentUser()?.name ?? '';
    return name.charAt(0).toUpperCase();
  }
}
