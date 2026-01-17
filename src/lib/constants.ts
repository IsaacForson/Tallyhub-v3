// TallyHub v3.0 - Application Constants

// ============================================
// App Info
// ============================================

export const APP_NAME = 'TallyHub';
export const APP_VERSION = '3.0.0';
export const APP_DESCRIPTION = 'Modern Inventory & Business Management Platform';

// ============================================
// API Configuration
// ============================================

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';
export const API_TIMEOUT = 30000; // 30 seconds

// ============================================
// Pagination
// ============================================

export const DEFAULT_PAGE_SIZE = 20;
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];
export const MAX_PAGE_SIZE = 100;

// ============================================
// Currency & Formatting
// ============================================

export const DEFAULT_CURRENCY = 'USD';
export const DEFAULT_LOCALE = 'en-US';

export const SUPPORTED_CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'GHS', symbol: '₵', name: 'Ghana Cedi' },
  { code: 'NGN', symbol: '₦', name: 'Nigerian Naira' },
  { code: 'KES', symbol: 'KSh', name: 'Kenyan Shilling' },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand' },
] as const;

// ============================================
// Date & Time
// ============================================

export const DATE_FORMATS = {
  short: 'MM/dd/yyyy',
  medium: 'MMM dd, yyyy',
  long: 'MMMM dd, yyyy',
  full: 'EEEE, MMMM dd, yyyy',
} as const;

export const TIME_FORMATS = {
  '12h': 'hh:mm a',
  '24h': 'HH:mm',
} as const;

// ============================================
// User Roles & Permissions
// ============================================

export const USER_ROLES = {
  owner: {
    name: 'Owner',
    description: 'Full access to all features and settings',
    level: 100,
  },
  admin: {
    name: 'Administrator',
    description: 'Manage users, settings, and all business operations',
    level: 80,
  },
  manager: {
    name: 'Manager',
    description: 'Manage inventory, sales, and reports',
    level: 60,
  },
  cashier: {
    name: 'Cashier',
    description: 'Process sales and basic inventory operations',
    level: 40,
  },
  viewer: {
    name: 'Viewer',
    description: 'View-only access to reports and data',
    level: 20,
  },
} as const;

// ============================================
// Transaction Status
// ============================================

export const TRANSACTION_STATUS = {
  pending: { label: 'Pending', color: 'warning' },
  completed: { label: 'Completed', color: 'success' },
  refunded: { label: 'Refunded', color: 'error' },
  partially_refunded: { label: 'Partially Refunded', color: 'warning' },
  voided: { label: 'Voided', color: 'neutral' },
} as const;

// ============================================
// Payment Methods
// ============================================

export const PAYMENT_METHODS = {
  cash: { label: 'Cash', icon: 'cash' },
  card: { label: 'Card', icon: 'credit-card' },
  mobile_money: { label: 'Mobile Money', icon: 'phone' },
  bank_transfer: { label: 'Bank Transfer', icon: 'building-bank' },
  credit: { label: 'Credit', icon: 'document-text' },
  split: { label: 'Split Payment', icon: 'arrows-split' },
} as const;

// ============================================
// Stock Status
// ============================================

export const STOCK_STATUS = {
  in_stock: { label: 'In Stock', color: 'success' },
  low_stock: { label: 'Low Stock', color: 'warning' },
  out_of_stock: { label: 'Out of Stock', color: 'error' },
} as const;

export const DEFAULT_LOW_STOCK_THRESHOLD = 10;
export const DEFAULT_REORDER_POINT = 5;

// ============================================
// Purchase Order Status
// ============================================

export const PURCHASE_ORDER_STATUS = {
  draft: { label: 'Draft', color: 'neutral' },
  pending: { label: 'Pending Approval', color: 'warning' },
  approved: { label: 'Approved', color: 'info' },
  ordered: { label: 'Ordered', color: 'primary' },
  partial: { label: 'Partially Received', color: 'warning' },
  received: { label: 'Received', color: 'success' },
  cancelled: { label: 'Cancelled', color: 'error' },
} as const;

// ============================================
// Business Types & Industries
// ============================================

export const BUSINESS_TYPES = [
  { value: 'retail', label: 'Retail' },
  { value: 'wholesale', label: 'Wholesale' },
  { value: 'distributor', label: 'Distributor' },
  { value: 'hybrid', label: 'Hybrid (Retail + Wholesale)' },
] as const;

export const INDUSTRIES = [
  { value: 'supermarket', label: 'Supermarket & Grocery' },
  { value: 'electronics', label: 'Electronics & Appliances' },
  { value: 'fashion', label: 'Fashion & Apparel' },
  { value: 'hardware', label: 'Hardware & Building Materials' },
  { value: 'pharmaceutical', label: 'Pharmaceutical & Health' },
  { value: 'food_beverage', label: 'Food & Beverage' },
  { value: 'general', label: 'General Merchandise' },
] as const;

// ============================================
// Location Types
// ============================================

export const LOCATION_TYPES = [
  { value: 'store', label: 'Retail Store' },
  { value: 'warehouse', label: 'Warehouse' },
  { value: 'office', label: 'Office' },
] as const;

// ============================================
// Units of Measure
// ============================================

export const UNITS_OF_MEASURE = [
  { value: 'piece', label: 'Piece (pc)', shortLabel: 'pc' },
  { value: 'box', label: 'Box', shortLabel: 'box' },
  { value: 'pack', label: 'Pack', shortLabel: 'pk' },
  { value: 'case', label: 'Case', shortLabel: 'cs' },
  { value: 'dozen', label: 'Dozen', shortLabel: 'dz' },
  { value: 'kg', label: 'Kilogram (kg)', shortLabel: 'kg' },
  { value: 'g', label: 'Gram (g)', shortLabel: 'g' },
  { value: 'lb', label: 'Pound (lb)', shortLabel: 'lb' },
  { value: 'oz', label: 'Ounce (oz)', shortLabel: 'oz' },
  { value: 'l', label: 'Liter (L)', shortLabel: 'L' },
  { value: 'ml', label: 'Milliliter (mL)', shortLabel: 'mL' },
  { value: 'm', label: 'Meter (m)', shortLabel: 'm' },
  { value: 'cm', label: 'Centimeter (cm)', shortLabel: 'cm' },
  { value: 'ft', label: 'Foot (ft)', shortLabel: 'ft' },
  { value: 'in', label: 'Inch (in)', shortLabel: 'in' },
] as const;

// ============================================
// Tax Rates (Common)
// ============================================

export const COMMON_TAX_RATES = [
  { value: 0, label: 'No Tax (0%)' },
  { value: 5, label: '5%' },
  { value: 7.5, label: '7.5%' },
  { value: 10, label: '10%' },
  { value: 12.5, label: '12.5%' },
  { value: 15, label: '15%' },
  { value: 18, label: '18%' },
  { value: 20, label: '20%' },
] as const;

// ============================================
// File Upload
// ============================================

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
export const ALLOWED_DOCUMENT_TYPES = ['application/pdf', 'text/csv', 'application/vnd.ms-excel'];

// ============================================
// Validation Limits
// ============================================

export const VALIDATION = {
  productName: { min: 2, max: 200 },
  productDescription: { max: 2000 },
  sku: { min: 2, max: 50 },
  barcode: { min: 8, max: 20 },
  categoryName: { min: 2, max: 100 },
  customerName: { min: 2, max: 100 },
  email: { max: 254 },
  phone: { min: 7, max: 20 },
  notes: { max: 5000 },
  password: { min: 8, max: 128 },
} as const;

// ============================================
// Keyboard Shortcuts
// ============================================

export const KEYBOARD_SHORTCUTS = {
  newSale: { key: 'F1', description: 'New Sale' },
  search: { key: 'Ctrl+K', description: 'Global Search' },
  save: { key: 'Ctrl+S', description: 'Save' },
  cancel: { key: 'Escape', description: 'Cancel/Close' },
  payment: { key: 'F2', description: 'Process Payment' },
  printReceipt: { key: 'Ctrl+P', description: 'Print Receipt' },
  clearCart: { key: 'F12', description: 'Clear Cart' },
} as const;

// ============================================
// Chart Colors
// ============================================

export const CHART_COLORS = {
  primary: 'oklch(var(--p))',
  secondary: 'oklch(var(--s))',
  accent: 'oklch(var(--a))',
  success: 'oklch(var(--su))',
  warning: 'oklch(var(--wa))',
  error: 'oklch(var(--er))',
  info: 'oklch(var(--in))',
} as const;

export const CHART_COLOR_PALETTE = [
  '#6366f1', // indigo
  '#22c55e', // green
  '#f59e0b', // amber
  '#ef4444', // red
  '#3b82f6', // blue
  '#ec4899', // pink
  '#8b5cf6', // violet
  '#14b8a6', // teal
];
