import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { NgIcon } from '@ng-icons/core';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { SaleService } from '../../../core/services/sale.service';
import { SaleListItem } from '../../../core/models/sale.model';
import { TableSkeletonComponent } from '../../../shared/components/skeleton/table-skeleton';
import { ErrorAlertComponent } from '../../../shared/components/error-alert/error-alert';
import { PaginationComponent } from '../../../shared/components/pagination/pagination';
import { CurrencyBrPipe } from '../../../shared/pipes/currency-br.pipe';
import { ApiError } from '../../../core/models/api-response.model';

@Component({
  selector: 'app-sales-list',
  standalone: true,
  imports: [
    RouterLink,
    DatePipe,
    NgIcon,
    HlmIcon,
    ...HlmTableImports,
    ...HlmCardImports,
    HlmButton,
    HlmBadge,
    TableSkeletonComponent,
    ErrorAlertComponent,
    PaginationComponent,
    CurrencyBrPipe,
  ],
  template: `
    <div class="space-y-5">

      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold tracking-tight text-foreground">Sales</h1>
          <p class="text-muted-foreground mt-0.5 text-sm">Track and manage all sales records</p>
        </div>
        <a routerLink="/sales/new">
          <button hlmBtn class="gap-2" class="bg-violet-500 hover:bg-violet-600 text-white">
            <ng-icon hlm name="lucidePlus" size="sm" />
            New Sale
          </button>
        </a>
      </div>

      @if (loading()) {
        <app-table-skeleton [rows]="8" [cols]="7" />
      } @else if (error()) {
        <app-error-alert [message]="error()" />
      } @else {
        <div hlmCard>
          <div hlmTableContainer>
            <table hlmTable>
              <thead hlmTHead>
                <tr hlmTr>
                  <th hlmTh class="w-36">Sale #</th>
                  <th hlmTh class="w-28">Date</th>
                  <th hlmTh>Customer</th>
                  <th hlmTh>Branch</th>
                  <th hlmTh class="text-right">Total</th>
                  <th hlmTh class="w-16 text-center">Items</th>
                  <th hlmTh class="w-24">Status</th>
                  <th hlmTh class="w-32">Actions</th>
                </tr>
              </thead>
              <tbody hlmTBody>
                @for (sale of sales(); track sale.id) {
                  <tr hlmTr [class.opacity-40]="sale.isCancelled">
                    <td hlmTd>
                      <span class="font-mono text-xs font-medium text-foreground">{{ sale.saleNumber }}</span>
                    </td>
                    <td hlmTd class="text-muted-foreground text-sm">
                      {{ sale.saleDate | date: 'dd/MM/yyyy' }}
                    </td>
                    <td hlmTd class="font-medium">{{ sale.customerName }}</td>
                    <td hlmTd class="text-muted-foreground">{{ sale.branchName }}</td>
                    <td hlmTd class="text-right font-semibold tabular-nums">
                      {{ sale.totalAmount | currencyBr }}
                    </td>
                    <td hlmTd class="text-center text-sm">{{ sale.itemCount }}</td>
                    <td hlmTd>
                      <span hlmBadge [variant]="sale.isCancelled ? 'destructive' : 'default'">
                        {{ sale.isCancelled ? 'Cancelled' : 'Active' }}
                      </span>
                    </td>
                    <td hlmTd>
                      <div class="flex items-center gap-1.5">
                        <a [routerLink]="['/sales', sale.id]">
                          <button hlmBtn variant="ghost" size="icon-sm" aria-label="View sale">
                            <ng-icon hlm name="lucideChevronRight" size="sm" />
                          </button>
                        </a>
                        @if (!sale.isCancelled) {
                          <a [routerLink]="['/sales', sale.id, 'edit']">
                            <button hlmBtn variant="ghost" size="icon-sm" aria-label="Edit sale">
                              <ng-icon hlm name="lucidePencil" size="sm" />
                            </button>
                          </a>
                          <button
                            hlmBtn
                            variant="ghost"
                            size="icon-sm"
                            class="text-destructive hover:text-destructive"
                            aria-label="Cancel sale"
                            (click)="cancelSale(sale)"
                          >
                            <ng-icon hlm name="lucideXCircle" size="sm" />
                          </button>
                        }
                      </div>
                    </td>
                  </tr>
                } @empty {
                  <tr hlmTr>
                    <td hlmTd colspan="8">
                      <div class="flex flex-col items-center gap-2 py-12 text-center">
                        <ng-icon hlm name="lucidePackage" size="xl" class="text-muted-foreground/40" />
                        <p class="text-muted-foreground text-sm font-medium">No sales found</p>
                        <a routerLink="/sales/new">
                          <button hlmBtn variant="outline" size="sm" class="mt-1 gap-1.5">
                            <ng-icon hlm name="lucidePlus" size="sm" />
                            Create your first sale
                          </button>
                        </a>
                      </div>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>

          <div hlmCardContent class="border-t pt-0">
            <app-pagination
              [currentPage]="currentPage()"
              [totalPages]="totalPages()"
              [totalCount]="totalCount()"
              (pageChange)="onPageChange($event)"
            />
          </div>
        </div>
      }
    </div>
  `,
})
export class SalesListComponent implements OnInit {
  private readonly saleService = inject(SaleService);

  readonly loading = signal(true);
  readonly sales = signal<SaleListItem[]>([]);
  readonly currentPage = signal(1);
  readonly totalPages = signal(1);
  readonly totalCount = signal(0);
  readonly error = signal<string | null>(null);

  private readonly pageSize = 10;

  ngOnInit(): void {
    this.loadSales();
  }

  onPageChange(page: number): void {
    this.currentPage.set(page);
    this.loadSales();
  }

  cancelSale(sale: SaleListItem): void {
    if (!confirm(`Cancel sale ${sale.saleNumber}? This cannot be undone.`)) return;

    this.saleService.cancel(sale.id).subscribe({
      next: () => this.loadSales(),
      error: (err) => {
        const body = err?.error as ApiError | undefined;
        this.error.set(body?.detail ?? 'Failed to cancel sale.');
      },
    });
  }

  private loadSales(): void {
    this.loading.set(true);
    this.error.set(null);

    this.saleService
      .list({ page: this.currentPage(), pageSize: this.pageSize })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => {
          this.sales.set(res.data);
          this.currentPage.set(res.currentPage);
          this.totalPages.set(res.totalPages);
          this.totalCount.set(res.totalCount);
        },
        error: (err) => {
          const body = err?.error as ApiError | undefined;
          this.error.set(body?.detail ?? 'Failed to load sales.');
        },
      });
  }
}
