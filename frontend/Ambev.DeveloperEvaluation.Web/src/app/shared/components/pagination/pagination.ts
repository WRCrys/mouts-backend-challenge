import { Component, EventEmitter, input, Output } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmButton } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [NgIcon, HlmIcon, HlmButton],
  template: `
    <div class="flex items-center justify-between px-1 py-3">
      <span class="text-muted-foreground text-sm">
        {{ totalCount() }} {{ totalCount() === 1 ? 'record' : 'records' }} total
      </span>
      <div class="flex items-center gap-1.5">
        <button
          hlmBtn
          variant="outline"
          size="icon-sm"
          [disabled]="currentPage() <= 1"
          (click)="pageChange.emit(currentPage() - 1)"
          aria-label="Previous page"
        >
          <ng-icon hlm name="lucideChevronLeft" size="sm" />
        </button>
        <span class="text-muted-foreground min-w-24 text-center text-sm">
          Page {{ currentPage() }} of {{ totalPages() }}
        </span>
        <button
          hlmBtn
          variant="outline"
          size="icon-sm"
          [disabled]="currentPage() >= totalPages()"
          (click)="pageChange.emit(currentPage() + 1)"
          aria-label="Next page"
        >
          <ng-icon hlm name="lucideChevronRight" size="sm" />
        </button>
      </div>
    </div>
  `,
})
export class PaginationComponent {
  readonly currentPage = input(1);
  readonly totalPages = input(1);
  readonly totalCount = input(0);

  @Output() pageChange = new EventEmitter<number>();
}
