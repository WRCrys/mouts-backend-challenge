import { Component, computed, inject, OnInit, signal } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { NgIcon } from '@ng-icons/core';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmLabel } from '@spartan-ng/helm/label';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { SaleService } from '../../../core/services/sale.service';
import { CreateSaleRequest, SaleItemRequest } from '../../../core/models/sale.model';
import { FormSkeletonComponent } from '../../../shared/components/skeleton/form-skeleton';
import { ErrorAlertComponent } from '../../../shared/components/error-alert/error-alert';
import { CurrencyBrPipe } from '../../../shared/pipes/currency-br.pipe';
import { calculateDiscount, calculateItemTotal } from '../../../shared/utils/discount.util';
import { ApiError } from '../../../core/models/api-response.model';

interface ItemPreview {
  discount: number;
  total: number;
}

@Component({
  selector: 'app-sale-form',
  standalone: true,
  imports: [
    RouterLink,
    ReactiveFormsModule,
    NgIcon,
    HlmIcon,
    ...HlmCardImports,
    HlmButton,
    HlmInput,
    HlmLabel,
    HlmBadge,
    FormSkeletonComponent,
    ErrorAlertComponent,
    CurrencyBrPipe,
  ],
  template: `
    <div class="space-y-6">
      <div class="flex items-center gap-2">
        <a routerLink="/sales">
          <button hlmBtn variant="ghost" size="sm" class="gap-1.5">
            <ng-icon hlm name="lucideChevronLeft" size="sm" />
            Back
          </button>
        </a>
        <div>
          <h1 class="text-2xl font-bold tracking-tight text-foreground">
            {{ isEdit() ? 'Edit Sale' : 'New Sale' }}
          </h1>
          <p class="text-muted-foreground text-sm">
            {{ isEdit() ? 'Update sale details and items' : 'Fill in the details to create a sale' }}
          </p>
        </div>
      </div>

      @if (loadingData()) {
        <app-form-skeleton />
      } @else {
        <app-error-alert [message]="error()" />

        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-6">
          <div hlmCard>
            <div hlmCardHeader>
              <h2 hlmCardTitle>Sale Information</h2>
            </div>
            <div hlmCardContent>
              <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div class="space-y-1">
                  <label hlmLabel for="saleNumber">Sale Number</label>
                  <input hlmInput id="saleNumber" formControlName="saleNumber" class="w-full" placeholder="SALE-2026-001" />
                  @if (ctrl('saleNumber').invalid && ctrl('saleNumber').touched) {
                    <p class="text-destructive text-xs">Required.</p>
                  }
                </div>

                <div class="space-y-1">
                  <label hlmLabel for="saleDate">Sale Date</label>
                  <input hlmInput id="saleDate" type="date" formControlName="saleDate" class="w-full" />
                  @if (ctrl('saleDate').invalid && ctrl('saleDate').touched) {
                    <p class="text-destructive text-xs">Required.</p>
                  }
                </div>

                <div class="space-y-1">
                  <label hlmLabel for="customerId">Customer ID</label>
                  <input hlmInput id="customerId" formControlName="customerId" class="w-full" placeholder="00000000-0000-0000-0000-000000000000" />
                  @if (ctrl('customerId').invalid && ctrl('customerId').touched) {
                    <p class="text-destructive text-xs">Required.</p>
                  }
                </div>

                <div class="space-y-1">
                  <label hlmLabel for="customerName">Customer Name</label>
                  <input hlmInput id="customerName" formControlName="customerName" class="w-full" />
                  @if (ctrl('customerName').invalid && ctrl('customerName').touched) {
                    <p class="text-destructive text-xs">Required.</p>
                  }
                </div>

                <div class="space-y-1">
                  <label hlmLabel for="branchId">Branch ID</label>
                  <input hlmInput id="branchId" formControlName="branchId" class="w-full" placeholder="00000000-0000-0000-0000-000000000000" />
                  @if (ctrl('branchId').invalid && ctrl('branchId').touched) {
                    <p class="text-destructive text-xs">Required.</p>
                  }
                </div>

                <div class="space-y-1">
                  <label hlmLabel for="branchName">Branch Name</label>
                  <input hlmInput id="branchName" formControlName="branchName" class="w-full" />
                  @if (ctrl('branchName').invalid && ctrl('branchName').touched) {
                    <p class="text-destructive text-xs">Required.</p>
                  }
                </div>
              </div>
            </div>
          </div>

          <div hlmCard>
            <div hlmCardHeader>
              <div class="flex items-center justify-between">
                <div>
                  <h2 hlmCardTitle class="text-base">Line Items</h2>
                  <p hlmCardDescription class="text-xs">Discounts apply automatically: 4–9 items = 10%, 10–20 = 20%</p>
                </div>
                <button hlmBtn type="button" variant="outline" size="sm" class="gap-1.5" (click)="addItem()">
                  <ng-icon hlm name="lucidePlus" size="sm" />
                  Add Item
                </button>
              </div>
            </div>
            <div hlmCardContent class="space-y-4">
              @if (itemsArray.length === 0) {
                <p class="text-muted-foreground py-4 text-center text-sm">
                  Add at least one item.
                </p>
              }

              @for (item of itemsArray.controls; track $index) {
                <div [formGroup]="asGroup(item)" class="grid grid-cols-2 gap-3 rounded-lg border p-4 md:grid-cols-4">
                  <div class="col-span-2 space-y-1 md:col-span-1">
                    <label hlmLabel>Product Name</label>
                    <input hlmInput formControlName="productName" class="w-full" placeholder="Product name" />
                    @if (asGroup(item).get('productName')?.invalid && asGroup(item).get('productName')?.touched) {
                      <p class="text-destructive text-xs">Required.</p>
                    }
                  </div>

                  <div class="space-y-1">
                    <label hlmLabel>Product ID</label>
                    <input hlmInput formControlName="productId" class="w-full" placeholder="00000000-0000-0000-0000-000000000000" />
                    @if (asGroup(item).get('productId')?.invalid && asGroup(item).get('productId')?.touched) {
                      <p class="text-destructive text-xs">Required.</p>
                    }
                  </div>

                  <div class="space-y-1">
                    <label hlmLabel>Qty (1–20)</label>
                    <input hlmInput type="number" formControlName="quantity" min="1" max="20" class="w-full" />
                    @if (asGroup(item).get('quantity')?.invalid && asGroup(item).get('quantity')?.touched) {
                      <p class="text-destructive text-xs">1–20 only.</p>
                    }
                  </div>

                  <div class="space-y-1">
                    <label hlmLabel>Unit Price</label>
                    <input hlmInput type="number" formControlName="unitPrice" min="0.01" step="0.01" class="w-full" />
                    @if (asGroup(item).get('unitPrice')?.invalid && asGroup(item).get('unitPrice')?.touched) {
                      <p class="text-destructive text-xs">Required.</p>
                    }
                  </div>

                  <div class="col-span-2 flex items-end justify-between md:col-span-4">
                    <div class="flex items-center gap-3">
                      @if (itemPreview($index).discount > 0) {
                        <span hlmBadge variant="secondary">
                          {{ itemPreview($index).discount * 100 }}% off
                        </span>
                      }
                      <span class="text-muted-foreground text-sm">
                        Total: <strong>{{ itemPreview($index).total | currencyBr }}</strong>
                      </span>
                    </div>
                    <button
                      hlmBtn
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      class="text-destructive hover:text-destructive"
                      (click)="removeItem($index)"
                      aria-label="Remove item"
                    >
                      <ng-icon hlm name="lucideTrash2" size="sm" />
                    </button>
                  </div>
                </div>
              }
            </div>
          </div>

          <div class="flex justify-end gap-3">
            <a routerLink="/sales">
              <button hlmBtn type="button" class="bg-red-500 hover:bg-red-600 text-white">
                Cancel
              </button>
            </a>
            <button hlmBtn type="submit" [disabled]="loading()" class="bg-violet-500 hover:bg-violet-600 text-white">
              {{ loading() ? 'Saving…' : isEdit() ? 'Update Sale' : 'Create Sale' }}
            </button>
          </div>
        </form>
      }
    </div>
  `,
})
export class SaleFormComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly saleService = inject(SaleService);

  readonly loading = signal(false);
  readonly loadingData = signal(false);
  readonly error = signal<string | null>(null);

  private readonly id = this.route.snapshot.params['id'] as string | undefined;
  readonly isEdit = computed(() => !!this.id);

  readonly form = new FormGroup({
    saleNumber: new FormControl('', Validators.required),
    saleDate: new FormControl('', Validators.required),
    customerId: new FormControl('', Validators.required),
    customerName: new FormControl('', Validators.required),
    branchId: new FormControl('', Validators.required),
    branchName: new FormControl('', Validators.required),
    items: new FormArray<FormGroup>([]),
  });

  get itemsArray(): FormArray {
    return this.form.get('items') as FormArray;
  }

  ctrl(name: string): AbstractControl {
    return this.form.get(name)!;
  }

  asGroup(ctrl: AbstractControl): FormGroup {
    return ctrl as FormGroup;
  }

  itemPreview(index: number): ItemPreview {
    const group = this.itemsArray.at(index) as FormGroup;
    const qty = Number(group.get('quantity')?.value ?? 0);
    const price = Number(group.get('unitPrice')?.value ?? 0);
    return {
      discount: calculateDiscount(qty),
      total: calculateItemTotal(qty, price),
    };
  }

  ngOnInit(): void {
    if (this.isEdit()) {
      this.loadSale();
    } else {
      this.addItem();
    }
  }

  addItem(): void {
    this.itemsArray.push(
      new FormGroup({
        productId: new FormControl('', Validators.required),
        productName: new FormControl('', Validators.required),
        quantity: new FormControl(1, [Validators.required, Validators.min(1), Validators.max(20)]),
        unitPrice: new FormControl<number | null>(null, [
          Validators.required,
          Validators.min(0.01),
        ]),
      }),
    );
  }

  removeItem(index: number): void {
    this.itemsArray.removeAt(index);
  }

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.itemsArray.length === 0) return;

    const value = this.form.value;
    const items: SaleItemRequest[] = (value.items ?? []).map((i: SaleItemRequest) => ({
      productId: i.productId,
      productName: i.productName,
      quantity: Number(i.quantity),
      unitPrice: Number(i.unitPrice),
    }));

    const payload: CreateSaleRequest = {
      saleNumber: value.saleNumber!,
      saleDate: value.saleDate!,
      customerId: value.customerId!,
      customerName: value.customerName!,
      branchId: value.branchId!,
      branchName: value.branchName!,
      items,
    };

    this.loading.set(true);
    this.error.set(null);

    const request$ = this.isEdit()
      ? this.saleService.update(this.id!, payload)
      : this.saleService.create(payload);

    request$.pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (res) => this.router.navigate(['/sales', res.id]),
      error: (err) => {
        const body = err?.error as ApiError | undefined;
        this.error.set(body?.detail ?? body?.error ?? 'Failed to save sale.');
      },
    });
  }

  private loadSale(): void {
    this.loadingData.set(true);

    this.saleService
      .getById(this.id!)
      .pipe(finalize(() => this.loadingData.set(false)))
      .subscribe({
        next: (sale) => {
          this.form.patchValue({
            saleNumber: sale.saleNumber,
            saleDate: sale.saleDate.substring(0, 10),
            customerId: sale.customerId,
            customerName: sale.customerName,
            branchId: sale.branchId,
            branchName: sale.branchName,
          });

          this.itemsArray.clear();
          sale.items
            .filter((i) => !i.isCancelled)
            .forEach((i) => {
              this.itemsArray.push(
                new FormGroup({
                  productId: new FormControl(i.productId, Validators.required),
                  productName: new FormControl(i.productName, Validators.required),
                  quantity: new FormControl(i.quantity, [
                    Validators.required,
                    Validators.min(1),
                    Validators.max(20),
                  ]),
                  unitPrice: new FormControl(i.unitPrice, [
                    Validators.required,
                    Validators.min(0.01),
                  ]),
                }),
              );
            });
        },
        error: (err) => {
          const body = err?.error as ApiError | undefined;
          this.error.set(body?.detail ?? 'Failed to load sale data.');
        },
      });
  }
}
