import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { NgIcon } from '@ng-icons/core';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';
import { AuthService } from '../../../core/services/auth.service';
import { ErrorAlertComponent } from '../../../shared/components/error-alert/error-alert';
import { ApiError } from '../../../core/models/api-response.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    NgIcon,
    HlmIcon,
    HlmButton,
    HlmInput,
    HlmLabel,
    ErrorAlertComponent,
  ],
  template: `
    <div class="flex min-h-screen">

      <div class="hidden flex-col justify-between bg-gradient-to-br from-green-600 to-violet-800 p-12 text-white lg:flex lg:w-1/2">
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
            <ng-icon hlm name="lucideCode" size="lg" class="text-white" />
          </div>
          <span class="text-xl font-bold tracking-tight">Mouts Challenger</span>
        </div>
      </div>

      <div class="flex w-full flex-col items-center justify-center bg-background px-6 py-12 lg:w-1/2 lg:px-16">
        <div class="w-full max-w-sm space-y-8">

          <div class="space-y-1">
            <h2 class="text-2xl font-bold tracking-tight text-foreground">Welcome back</h2>
            <p class="text-muted-foreground text-sm">Sign in to your account to continue</p>
          </div>

          <app-error-alert [message]="error()" />

          <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-5">

            <div class="space-y-1.5">
              <label hlmLabel for="email">Email address</label>
              <div class="relative">
                <ng-icon
                  hlm
                  name="lucideMail"
                  size="sm"
                  class="text-muted-foreground pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
                />
                <input
                  hlmInput
                  id="email"
                  type="email"
                  formControlName="email"
                  placeholder="you@example.com"
                  autocomplete="email"
                  class="w-full pl-10"
                />
              </div>
              @if (form.get('email')?.invalid && form.get('email')?.touched) {
                <p class="text-destructive text-xs">Enter a valid email address.</p>
              }
            </div>

            <div class="space-y-1.5">
              <label hlmLabel for="password">Password</label>
              <div class="relative">
                <ng-icon
                  hlm
                  name="lucideLock"
                  size="sm"
                  class="text-muted-foreground pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
                />
                <input
                  hlmInput
                  id="password"
                  [type]="showPassword() ? 'text' : 'password'"
                  formControlName="password"
                  placeholder="••••••••"
                  autocomplete="current-password"
                  class="w-full pl-10 pr-10"
                />
                <button
                  type="button"
                  (click)="togglePassword()"
                  class="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2 rounded focus:outline-none"
                  [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'"
                >
                  <ng-icon hlm [name]="showPassword() ? 'lucideEyeOff' : 'lucideEye'" size="sm" />
                </button>
              </div>
              @if (form.get('password')?.invalid && form.get('password')?.touched) {
                <p class="text-destructive text-xs">Password is required.</p>
              }
            </div>

            <button
              hlmBtn
              type="submit"
              class="w-full bg-violet-500"
              [disabled]="loading()"
            >
              @if (loading()) {
                <span class="flex items-center justify-center gap-2">
                  <span class="border-primary-foreground/40 border-primary-foreground h-4 w-4 animate-spin rounded-full border-2 border-t-transparent"></span>
                  Signing in…
                </span>
              } @else {
                <span class="flex items-center justify-center gap-2">
                  <ng-icon hlm name="lucideLogIn" size="sm" />
                  Sign in
                </span>
              }
            </button>
          </form>
        </div>
      </div>

    </div>
  `,
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly showPassword = signal(false);
  readonly currentYear = new Date().getFullYear();

  readonly features = [
    { icon: 'lucideTrendingUp', label: 'Real-time sales tracking and analytics' },
    { icon: 'lucideBuilding2', label: 'Multi-branch management' },
    { icon: 'lucideShieldCheck', label: 'Secure, role-based access control' },
    { icon: 'lucidePackage', label: 'Automated discount calculation' },
  ];

  readonly form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  });

  togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    this.loading.set(true);
    this.error.set(null);

    const { email, password } = this.form.value;

    this.authService
      .login({ email: email!, password: password! })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => this.router.navigate(['/sales']),
        error: (err) => {
          const body = err?.error as ApiError | undefined;
          this.error.set(
            body?.detail ?? body?.error ?? 'Invalid credentials. Please try again.',
          );
        },
      });
  }
}
