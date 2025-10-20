import { FilterParams, PaginatedResponse } from "../types/api.types.js";

export interface BaseRepository<T> {
  findAll(filterParams?: FilterParams): Promise<PaginatedResponse<T>>;
  findById(id: string): Promise<T | null>;
  create(item: T): Promise<T>;
  update(id: string, item: Partial<T>): Promise<T | null>;
  delete(id: string): Promise<boolean>;
  exists(id: string): Promise<boolean>;
  count(filterParams?: FilterParams): Promise<number>;
}
