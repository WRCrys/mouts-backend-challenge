import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { finalize } from 'rxjs/operators';
import { NgIcon } from '@ng-icons/core';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { SaleService } from '../../../core/services/sale.service';
import { Sale } from '../../../core/models/sale.model';
import { DetailSkeletonComponent } from '../../../shared/components/skeleton/detail-skeleton';
import { ErrorAlertComponent } from '../../../shared/components/error-alert/error-alert';
import { CurrencyBrPipe } from '../../../shared/pipes/currency-br.pipe';
import { DiscountLabelPipe } from '../../../shared/pipes/discount-label.pipe';
import { ApiError } from '../../../core/models/api-response.model';

@Component({
  selector: 'app-sale-detail',
  standalone: true,
  imports: [
    RouterLink,
    DatePipe,
    NgIcon,
    HlmIcon,
    ...HlmCardImports,
    ...HlmTableImports,
    HlmButton,
    HlmBadge,
    DetailSkeletonComponent,
    ErrorAlertComponent,
    CurrencyBrPipe,
    DiscountLabelPipe,
  ],
  template: `
    <div class="space-y-6">

      <div class="flex items-center gap-2">
        <a routerLink="/sales">
          <button hlmBtn variant="ghost" size="sm" class="gap-1.5">
            <ng-icon hlm name="lucideChevronLeft" size="sm" />
            Back to Sales
          </button>
        </a>
      </div>

      @if (loading()) {
        <app-detail-skeleton />
      } @else if (error()) {
        <div class="space-y-3">
          <app-error-alert [message]="error()" />
          <a routerLink="/sales">
            <button hlmBtn variant="outline">Go back</button>
          </a>
        </div>
      } @else if (sale()) {

        <div hlmCard>
          <div hlmCardHeader>
            <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div class="space-y-1">
                <div class="flex items-center gap-2">
                  <h1 hlmCardTitle class="text-xl">{{ sale()!.saleNumber }}</h1>
                  <span hlmBadge [variant]="sale()!.isCancelled ? 'destructive' : 'default'">
                    {{ sale()!.isCancelled ? 'Cancelled' : 'Active' }}
                  </span>
                </div>
                <p hlmCardDescription>
                  {{ sale()!.saleDate | date: 'MMMM d, yyyy' }}
                </p>
              </div>

              @if (!sale()!.isCancelled) {
                <div class="flex items-center gap-2">
                  <a [routerLink]="['/sales', sale()!.id, 'edit']">
                    <button hlmBtn variant="outline" size="sm" class="gap-1.5">
                      <ng-icon hlm name="lucidePencil" size="sm" />
                      Edit
                    </button>
                  </a>
                  <button hlmBtn variant="destructive" size="sm" class="gap-1.5" (click)="cancelSale()">
                    <ng-icon hlm name="lucideXCircle" size="sm" />
                    Cancel Sale
                  </button>
                </div>
              }
            </div>
          </div>

          <div hlmCardContent>
            <div class="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
              <div class="space-y-0.5">
                <p class="text-muted-foreground text-xs font-medium uppercase tracking-wider">Customer</p>
                <p class="font-semibold">{{ sale()!.customerName }}</p>
              </div>
              <div class="space-y-0.5">
                <p class="text-muted-foreground text-xs font-medium uppercase tracking-wider">Branch</p>
                <p class="font-semibold">{{ sale()!.branchName }}</p>
              </div>
              <div class="space-y-0.5">
                <p class="text-muted-foreground text-xs font-medium uppercase tracking-wider">Total Amount</p>
                <p class="text-primary text-xl font-bold tabular-nums">{{ sale()!.totalAmount | currencyBr }}</p>
              </div>
              <div class="space-y-0.5">
                <p class="text-muted-foreground text-xs font-medium uppercase tracking-wider">Items</p>
                <p class="font-semibold">{{ sale()!.items.length }}</p>
              </div>
              <div class="space-y-0.5">
                <p class="text-muted-foreground text-xs font-medium uppercase tracking-wider">Created</p>
                <p class="text-sm">{{ sale()!.createdAt | date: 'dd/MM/yyyy HH:mm' }}</p>
              </div>
              @if (sale()!.updatedAt) {
                <div class="space-y-0.5">
                  <p class="text-muted-foreground text-xs font-medium uppercase tracking-wider">Last updated</p>
                  <p class="text-sm">{{ sale()!.updatedAt | date: 'dd/MM/yyyy HH:mm' }}</p>
                </div>
              }
            </div>
          </div>
        </div>

        <div hlmCard>
          <div hlmCardHeader>
            <h2 hlmCardTitle class="text-base">Line Items</h2>
          </div>
          <div hlmTableContainer>
            <table hlmTable>
              <thead hlmTHead>
                <tr hlmTr>
                  <th hlmTh>Product</th>
                  <th hlmTh class="w-16 text-center">Qty</th>
                  <th hlmTh class="text-right">Unit Price</th>
                  <th hlmTh class="w-28 text-center">Discount</th>
                  <th hlmTh class="text-right">Total</th>
                  <th hlmTh class="w-24">Status</th>
                </tr>
              </thead>
              <tbody hlmTBody>
                @for (item of sale()!.items; track item.id) {
                  <tr hlmTr [class.opacity-40]="item.isCancelled">
                    <td hlmTd class="font-medium">{{ item.productName }}</td>
                    <td hlmTd class="text-center tabular-nums">{{ item.quantity }}</td>
                    <td hlmTd class="text-right tabular-nums">{{ item.unitPrice | currencyBr }}</td>
                    <td hlmTd class="text-center">
                      @if (item.discount > 0) {
                        <span hlmBadge variant="secondary" class="text-xs">
                          {{ item.quantity | discountLabel }}
                        </span>
                      } @else {
                        <span class="text-muted-foreground text-xs">—</span>
                      }
                    </td>
                    <td hlmTd class="text-right font-semibold tabular-nums">
                      {{ item.totalAmount | currencyBr }}
                    </td>
                    <td hlmTd>
                      <span hlmBadge [variant]="item.isCancelled ? 'destructive' : 'outline'" class="text-xs">
                        {{ item.isCancelled ? 'Cancelled' : 'Active' }}
                      </span>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>

          <div hlmCardContent class="flex justify-end border-t pt-4">
            <div class="flex items-baseline gap-2">
              <span class="text-muted-foreground text-sm">Sale total:</span>
              <span class="text-primary text-xl font-bold tabular-nums">{{ sale()!.totalAmount | currencyBr }}</span>
            </div>
          </div>
        </div>

      }
    </div>
  `,
})
export class SaleDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly saleService = inject(SaleService);

  readonly loading = signal(true);
  readonly sale = signal<Sale | null>(null);
  readonly error = signal<string | null>(null);

  private saleId!: string;

  ngOnInit(): void {
    this.saleId = this.route.snapshot.params['id'];
    this.loadSale();
  }

  cancelSale(): void {
    if (!confirm(`Cancel this sale? This cannot be undone.`)) return;

    this.saleService.cancel(this.saleId).subscribe({
      next: () => this.router.navigate(['/sales']),
      error: (err) => {
        const body = err?.error as ApiError | undefined;
        this.error.set(body?.detail ?? 'Failed to cancel sale.');
      },
    });
  }

  private loadSale(): void {
    this.loading.set(true);
    this.error.set(null);

    this.saleService
      .getById(this.saleId)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (sale) => this.sale.set(sale),
        error: (err) => {
          const body = err?.error as ApiError | undefined;
          this.error.set(body?.detail ?? 'Failed to load sale.');
        },
      });
  }
}
