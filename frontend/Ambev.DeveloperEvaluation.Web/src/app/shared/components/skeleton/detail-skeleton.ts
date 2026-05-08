import { Component } from '@angular/core';
import { HlmSkeleton } from '@spartan-ng/helm/skeleton';

@Component({
  selector: 'app-detail-skeleton',
  standalone: true,
  imports: [HlmSkeleton],
  template: `
    <div class="space-y-6">
      <div class="space-y-2">
        <div hlmSkeleton class="h-8 w-48 rounded"></div>
        <div hlmSkeleton class="h-5 w-32 rounded"></div>
      </div>
      <div class="grid grid-cols-2 gap-4 md:grid-cols-3">
        @for (item of [1, 2, 3, 4, 5, 6]; track item) {
          <div class="space-y-1">
            <div hlmSkeleton class="h-4 w-20 rounded"></div>
            <div hlmSkeleton class="h-6 w-36 rounded"></div>
          </div>
        }
      </div>
      <div class="space-y-3">
        <div hlmSkeleton class="h-6 w-24 rounded"></div>
        @for (row of [1, 2, 3]; track row) {
          <div class="flex gap-3">
            @for (col of [1, 2, 3, 4, 5]; track col) {
              <div hlmSkeleton class="h-10 flex-1 rounded"></div>
            }
          </div>
        }
      </div>
    </div>
  `,
})
export class DetailSkeletonComponent {}
