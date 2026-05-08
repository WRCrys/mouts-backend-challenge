import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar';

@Component({
  selector: 'app-page-layout',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <div class="bg-muted/30 min-h-screen">
      <app-navbar />
      <main class="container mx-auto px-4 py-8 max-w-6xl">
        <router-outlet />
      </main>
    </div>
  `,
})
export class PageLayoutComponent {}
