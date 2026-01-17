// TallyHub v3.0 - Type Definitions

// ============================================
// Base Types
// ============================================

export type ID = string;
export type Timestamp = string;

export interface BaseEntity {
  id: ID;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================
// User & Authentication
// ============================================

export type UserRole = 'owner' | 'admin' | 'manager' | 'cashier' | 'viewer';

export interface User extends BaseEntity {
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  isActive: boolean;
  lastLoginAt?: Timestamp;
}

export interface Session {
  user: User;
  token: string;
  expiresAt: Timestamp;
}

// ============================================
// Business & Location
// ============================================

export type BusinessType = 'retail' | 'wholesale' | 'distributor' | 'hybrid';
export type Industry = 
  | 'supermarket'
  | 'electronics'
  | 'fashion'
  | 'hardware'
  | 'pharmaceutical'
  | 'food_beverage'
  | 'general';

export interface Business extends BaseEntity {
  name: string;
  type: BusinessType;
  industry: Industry;
  email: string;
  phone: string;
  website?: string;
  logo?: string;
  taxId?: string;
  currency: string;
  timezone: string;
  settings: BusinessSettings;
}

export interface BusinessSettings {
  taxRate: number;
  lowStockThreshold: number;
  allowNegativeStock: boolean;
  requireCustomerForSale: boolean;
  defaultPaymentMethod: PaymentMethod;
  receiptHeader?: string;
  receiptFooter?: string;
}

export interface Location extends BaseEntity {
  businessId: ID;
  name: string;
  code: string;
  type: 'store' | 'warehouse' | 'office';
  address: Address;
  phone?: string;
  email?: string;
  isActive: boolean;
  isDefault: boolean;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

// ============================================
// Products & Inventory
// ============================================

export interface Category extends BaseEntity {
  name: string;
  slug: string;
  description?: string;
  parentId?: ID;
  image?: string;
  sortOrder: number;
}

export interface Product extends BaseEntity {
  sku: string;
  barcode?: string;
  name: string;
  description?: string;
  categoryId: ID;
  category?: Category;
  images: string[];
  costPrice: number;
  sellingPrice: number;
  taxable: boolean;
  isActive: boolean;
  trackInventory: boolean;
  reorderPoint: number;
  unit: string;
  weight?: number;
  dimensions?: ProductDimensions;
  variants?: ProductVariant[];
  tags: string[];
}

export interface ProductDimensions {
  length: number;
  width: number;
  height: number;
  unit: 'cm' | 'in';
}

export interface ProductVariant extends BaseEntity {
  productId: ID;
  name: string;
  sku: string;
  barcode?: string;
  costPrice: number;
  sellingPrice: number;
  attributes: Record<string, string>;
}

export interface InventoryItem extends BaseEntity {
  productId: ID;
  product?: Product;
  variantId?: ID;
  locationId: ID;
  location?: Location;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  lastCountedAt?: Timestamp;
}

export type StockMovementType = 
  | 'purchase'
  | 'sale'
  | 'return'
  | 'transfer_in'
  | 'transfer_out'
  | 'adjustment'
  | 'damage'
  | 'count';

export interface StockMovement extends BaseEntity {
  productId: ID;
  variantId?: ID;
  locationId: ID;
  type: StockMovementType;
  quantity: number;
  previousQuantity: number;
  newQuantity: number;
  reference?: string;
  notes?: string;
  performedBy: ID;
}

// ============================================
// Customers
// ============================================

export type CustomerType = 'individual' | 'business';

export interface Customer extends BaseEntity {
  type: CustomerType;
  firstName: string;
  lastName: string;
  companyName?: string;
  email?: string;
  phone?: string;
  address?: Address;
  taxId?: string;
  creditLimit: number;
  currentBalance: number;
  loyaltyPoints: number;
  tags: string[];
  notes?: string;
  isActive: boolean;
}

export interface CustomerGroup extends BaseEntity {
  name: string;
  description?: string;
  discountPercentage: number;
  priceListId?: ID;
}

// ============================================
// Sales & Transactions
// ============================================

export type PaymentMethod = 'cash' | 'card' | 'mobile_money' | 'bank_transfer' | 'credit' | 'split';
export type TransactionStatus = 'pending' | 'completed' | 'refunded' | 'partially_refunded' | 'voided';
export type DiscountType = 'percentage' | 'fixed';

export interface Sale extends BaseEntity {
  receiptNumber: string;
  locationId: ID;
  location?: Location;
  customerId?: ID;
  customer?: Customer;
  items: SaleItem[];
  subtotal: number;
  discountType?: DiscountType;
  discountValue: number;
  discountAmount: number;
  taxAmount: number;
  total: number;
  payments: Payment[];
  status: TransactionStatus;
  notes?: string;
  processedBy: ID;
  processedByUser?: User;
}

export interface SaleItem {
  id: ID;
  productId: ID;
  product?: Product;
  variantId?: ID;
  name: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  discountType?: DiscountType;
  discountValue: number;
  discountAmount: number;
  taxAmount: number;
  total: number;
}

export interface Payment {
  id: ID;
  method: PaymentMethod;
  amount: number;
  reference?: string;
  processedAt: Timestamp;
}

// ============================================
// Purchase Orders
// ============================================

export type PurchaseOrderStatus = 
  | 'draft'
  | 'pending'
  | 'approved'
  | 'ordered'
  | 'partial'
  | 'received'
  | 'cancelled';

export interface Supplier extends BaseEntity {
  name: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  address?: Address;
  paymentTerms?: string;
  notes?: string;
  isActive: boolean;
}

export interface PurchaseOrder extends BaseEntity {
  orderNumber: string;
  supplierId: ID;
  supplier?: Supplier;
  locationId: ID;
  location?: Location;
  items: PurchaseOrderItem[];
  subtotal: number;
  taxAmount: number;
  shippingCost: number;
  total: number;
  status: PurchaseOrderStatus;
  expectedDeliveryDate?: Timestamp;
  receivedDate?: Timestamp;
  notes?: string;
  createdBy: ID;
}

export interface PurchaseOrderItem {
  id: ID;
  productId: ID;
  product?: Product;
  variantId?: ID;
  quantity: number;
  receivedQuantity: number;
  unitCost: number;
  total: number;
}

// ============================================
// Reports & Analytics
// ============================================

export interface SalesSummary {
  totalSales: number;
  totalTransactions: number;
  averageOrderValue: number;
  totalDiscount: number;
  totalTax: number;
  netSales: number;
  comparisonPeriod?: {
    totalSales: number;
    percentageChange: number;
  };
}

export interface InventorySummary {
  totalProducts: number;
  totalValue: number;
  lowStockCount: number;
  outOfStockCount: number;
  topSellingProducts: Array<{
    product: Product;
    soldQuantity: number;
    revenue: number;
  }>;
}

export interface DashboardStats {
  sales: SalesSummary;
  inventory: InventorySummary;
  recentTransactions: Sale[];
  lowStockAlerts: InventoryItem[];
}

// ============================================
// UI & App State
// ============================================

export interface AppSettings {
  theme: string;
  sidebarCollapsed: boolean;
  compactMode: boolean;
  language: string;
  dateFormat: string;
  timeFormat: '12h' | '24h';
}

export interface Notification {
  id: ID;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  read: boolean;
  createdAt: Timestamp;
  link?: string;
}

export interface SearchResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface FilterOptions {
  search?: string;
  category?: ID;
  status?: string;
  dateFrom?: Timestamp;
  dateTo?: Timestamp;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

// ============================================
// API Response Types
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: {
    page?: number;
    pageSize?: number;
    total?: number;
    totalPages?: number;
  };
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string[]>;
}
