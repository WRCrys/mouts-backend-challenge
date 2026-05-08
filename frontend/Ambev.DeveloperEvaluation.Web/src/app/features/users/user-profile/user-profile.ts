import { Component, inject } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [NgIcon, HlmIcon, ...HlmCardImports, HlmBadge],
  template: `
    <div class="mx-auto max-w-md space-y-6">

      <div>
        <h1 class="text-2xl font-bold tracking-tight text-foreground">Profile</h1>
        <p class="text-muted-foreground mt-0.5 text-sm">Your account information</p>
      </div>

      @if (user()) {
        <div hlmCard>
          <div hlmCardContent class="pt-6">
            <div class="flex flex-col items-center gap-4 pb-4 text-center">
              <div class="bg-violet-500 flex h-20 w-20 items-center justify-center rounded-full text-3xl font-bold text-primary-foreground select-none">
                {{ initial() }}
              </div>
              <div>
                <p class="text-lg font-semibold text-foreground">{{ user()!.name }}</p>
                <p class="text-muted-foreground text-sm">{{ user()!.email }}</p>
              </div>
              <span hlmBadge variant="secondary" class="text-xs">
                <ng-icon hlm name="lucideShieldCheck" size="xs" class="mr-1" />
                {{ user()!.role }}
              </span>
            </div>
          </div>
        </div>
      } @else {
        <p class="text-muted-foreground text-sm">No profile information available. Please sign in again.</p>
      }
    </div>
  `,
})
export class UserProfileComponent {
  private readonly authService = inject(AuthService);
  protected readonly user = this.authService.currentUser;

  initial(): string {
    return (this.user()?.name ?? '?').charAt(0).toUpperCase();
  }
}
