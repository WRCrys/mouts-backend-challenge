export interface ApiResponse {
  success: boolean;
  message: string;
}

export interface ApiResponseWithData<T> extends ApiResponse {
  data: T;
}

export interface PaginatedResponse<T> extends ApiResponse {
  data: T[];
  currentPage: number;
  totalPages: number;
  totalCount: number;
}

export interface ApiError {
  type: string;
  error: string;
  detail: string;
}
