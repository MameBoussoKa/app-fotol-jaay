export type ProductCondition = 'NEW' | 'USED' | 'REFURBISHED' | 'DAMAGED';

export type SenegalCity =
  | 'DAKAR'
  | 'SAINT_LOUIS'
  | 'ZIGUINCHOR'
  | 'KAOLACK'
  | 'THIES'
  | 'LOUGA'
  | 'TAMBACOUNDA'
  | 'KEDOUGOU'
  | 'KOLDA'
  | 'FATICK'
  | 'DIOURBEL'
  | 'MATAM'
  | 'KAFFRINE'
  | 'SEDHIOU';

export interface Photo {
  id: string;
  url: string;
  filename: string;
  mimeType: string;
  size: number;
  order: number;
  productId: string;
}

export interface Category {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  photos: Photo[];
  price?: number;
  category?: string | Category;
  condition?: ProductCondition;
  location?: SenegalCity;
  publishedAt: string;
  sellerPhone: string;
  sellerWhatsapp: string;
  isVip: boolean;
  views?: number;
  likes?: number;
  status?: 'PENDING' | 'APPROVED' | 'REJECTED' | 'EXPIRED';
  sellerId?: string;
  sellerName?: string;
  rejectionReason?: string;
  createdAt?: string;
  updatedAt?: string;
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
  };
  categoryId?: string;
  expiresAt?: string;
  viewCount?: number;
}
