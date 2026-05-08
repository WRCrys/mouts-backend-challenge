import { Component } from '@angular/core';
import { HlmSkeleton } from '@spartan-ng/helm/skeleton';

@Component({
  selector: 'app-form-skeleton',
  standalone: true,
  imports: [HlmSkeleton],
  template: `
    <div class="space-y-6">
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        @for (field of [1, 2, 3, 4, 5, 6]; track field) {
          <div class="space-y-2">
            <div hlmSkeleton class="h-4 w-24 rounded"></div>
            <div hlmSkeleton class="h-10 w-full rounded"></div>
          </div>
        }
      </div>
      <div class="space-y-3">
        <div hlmSkeleton class="h-5 w-16 rounded"></div>
        @for (row of [1, 2]; track row) {
          <div class="flex gap-3">
            @for (col of [1, 2, 3, 4]; track col) {
              <div hlmSkeleton class="h-10 flex-1 rounded"></div>
            }
          </div>
        }
      </div>
    </div>
  `,
})
export class FormSkeletonComponent {}
