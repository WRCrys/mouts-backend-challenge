import { Component, input } from '@angular/core';
import { HlmSkeleton } from '@spartan-ng/helm/skeleton';

@Component({
  selector: 'app-table-skeleton',
  standalone: true,
  imports: [HlmSkeleton],
  template: `
    <div class="space-y-3">
      <div hlmSkeleton class="h-8 w-full rounded"></div>
      @for (row of rowsArray(); track $index) {
        <div class="flex gap-3">
          @for (col of colsArray(); track $index) {
            <div hlmSkeleton class="h-10 flex-1 rounded"></div>
          }
        </div>
      }
    </div>
  `,
})
export class TableSkeletonComponent {
  readonly rows = input(5);
  readonly cols = input(6);

  rowsArray() {
    return Array(this.rows());
  }

  colsArray() {
    return Array(this.cols());
  }
}
