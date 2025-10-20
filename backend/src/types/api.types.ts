export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface SortParams {
  sortBy?: string;
  order?: "asc" | "desc";
}

export interface FilterParams extends PaginationParams, SortParams {
  [key: string]: unknown;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ProductFilters extends FilterParams {
  search?: string | undefined;
  status?: "PENDING" | "APPROVED" | "REJECTED" | "EXPIRED" | undefined;
  isVip?: boolean | undefined;
  userId?: string | undefined;
  categoryId?: string | undefined;
  minPrice?: number | undefined;
  maxPrice?: number | undefined;
}

// export interface FilterParams {
//   page?: number;
//   pageSize?: number;
//   sortBy?: string;
//   sortOrder?: "asc" | "desc";
//   search?: string;
//   status?: "all" | "pending" | "approved" | "rejected" | "expired";
// }
