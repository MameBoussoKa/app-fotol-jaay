export interface AdminStats {
  totalProducts: number;
  pendingProducts: number;
  approvedProducts: number;
  rejectedProducts: number;
  totalUsers: number;
  activeUsers: number;
  totalCategories: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description?: string;
  productCount: number;
  isActive: boolean;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'admin' | 'seller' | 'buyer';
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
  lastLogin?: string;
  productCount: number;
  totalSales?: number;
}

export interface AdminAction {
  id: string;
  type:
    | 'approve_product'
    | 'reject_product'
    | 'suspend_user'
    | 'activate_user'
    | 'create_category'
    | 'update_category';
  description: string;
  performedBy: string;
  performedAt: string;
  targetId: string;
  targetType: 'product' | 'user' | 'category';
}
