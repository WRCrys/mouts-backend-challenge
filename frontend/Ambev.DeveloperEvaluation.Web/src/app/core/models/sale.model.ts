export interface SaleListItem {
  id: string;
  saleNumber: string;
  saleDate: string;
  customerName: string;
  branchName: string;
  totalAmount: number;
  isCancelled: boolean;
  itemCount: number;
}

export interface SaleItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  totalAmount: number;
  isCancelled: boolean;
}

export interface Sale {
  id: string;
  saleNumber: string;
  saleDate: string;
  customerId: string;
  customerName: string;
  branchId: string;
  branchName: string;
  totalAmount: number;
  isCancelled: boolean;
  createdAt: string;
  updatedAt: string | null;
  items: SaleItem[];
}

export interface SaleItemRequest {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface CreateSaleRequest {
  saleNumber: string;
  saleDate: string;
  customerId: string;
  customerName: string;
  branchId: string;
  branchName: string;
  items: SaleItemRequest[];
}

export type UpdateSaleRequest = CreateSaleRequest;

export interface CreateSaleResponse {
  id: string;
  saleNumber: string;
  totalAmount: number;
}

export type UpdateSaleResponse = CreateSaleResponse;

export interface SaleListParams {
  page: number;
  pageSize: number;
}
