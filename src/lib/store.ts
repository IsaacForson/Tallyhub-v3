// TallyHub v3.0 - Zustand Store
// Global state management for client-side state

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { 
  Product, 
  Customer, 
  SaleItem, 
  PaymentMethod,
  AppSettings,
  Notification,
} from '@/types';

// ============================================
// Cart Store (POS)
// ============================================

interface CartItem extends SaleItem {
  product: Product;
}

interface CartState {
  items: CartItem[];
  customerId: string | null;
  customer: Customer | null;
  discountType: 'percentage' | 'fixed' | null;
  discountValue: number;
  notes: string;
  
  // Actions
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  setCustomer: (customer: Customer | null) => void;
  setDiscount: (type: 'percentage' | 'fixed' | null, value: number) => void;
  setNotes: (notes: string) => void;
  clearCart: () => void;
  
  // Computed
  getSubtotal: () => number;
  getDiscountAmount: () => number;
  getTaxAmount: (taxRate: number) => number;
  getTotal: (taxRate: number) => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()((set, get) => ({
  items: [],
  customerId: null,
  customer: null,
  discountType: null,
  discountValue: 0,
  notes: '',

  addItem: (product, quantity = 1) => {
    set((state) => {
      const existingIndex = state.items.findIndex(
        (item) => item.productId === product.id
      );

      if (existingIndex >= 0) {
        const updatedItems = [...state.items];
        updatedItems[existingIndex] = {
          ...updatedItems[existingIndex],
          quantity: updatedItems[existingIndex].quantity + quantity,
          total: (updatedItems[existingIndex].quantity + quantity) * product.sellingPrice,
        };
        return { items: updatedItems };
      }

      const newItem: CartItem = {
        id: `item_${Date.now()}`,
        productId: product.id,
        product,
        variantId: undefined,
        name: product.name,
        sku: product.sku,
        quantity,
        unitPrice: product.sellingPrice,
        discountType: undefined,
        discountValue: 0,
        discountAmount: 0,
        taxAmount: 0,
        total: quantity * product.sellingPrice,
      };

      return { items: [...state.items, newItem] };
    });
  },

  removeItem: (itemId) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== itemId),
    }));
  },

  updateQuantity: (itemId, quantity) => {
    set((state) => ({
      items: state.items.map((item) =>
        item.id === itemId
          ? {
              ...item,
              quantity,
              total: quantity * item.unitPrice,
            }
          : item
      ),
    }));
  },

  setCustomer: (customer) => {
    set({ customer, customerId: customer?.id || null });
  },

  setDiscount: (type, value) => {
    set({ discountType: type, discountValue: value });
  },

  setNotes: (notes) => {
    set({ notes });
  },

  clearCart: () => {
    set({
      items: [],
      customerId: null,
      customer: null,
      discountType: null,
      discountValue: 0,
      notes: '',
    });
  },

  getSubtotal: () => {
    return get().items.reduce((sum, item) => sum + item.total, 0);
  },

  getDiscountAmount: () => {
    const { discountType, discountValue } = get();
    const subtotal = get().getSubtotal();

    if (!discountType || discountValue <= 0) return 0;

    if (discountType === 'percentage') {
      return subtotal * (discountValue / 100);
    }

    return Math.min(discountValue, subtotal);
  },

  getTaxAmount: (taxRate) => {
    const subtotal = get().getSubtotal();
    const discountAmount = get().getDiscountAmount();
    return (subtotal - discountAmount) * (taxRate / 100);
  },

  getTotal: (taxRate) => {
    const subtotal = get().getSubtotal();
    const discountAmount = get().getDiscountAmount();
    const taxAmount = get().getTaxAmount(taxRate);
    return subtotal - discountAmount + taxAmount;
  },

  getItemCount: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },
}));

// ============================================
// App Settings Store
// ============================================

interface AppState {
  settings: AppSettings;
  sidebarOpen: boolean;
  notifications: Notification[];
  
  // Actions
  updateSettings: (settings: Partial<AppSettings>) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
}

const defaultSettings: AppSettings = {
  theme: 'corporate',
  sidebarCollapsed: false,
  compactMode: false,
  language: 'en',
  dateFormat: 'MMM dd, yyyy',
  timeFormat: '12h',
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      settings: defaultSettings,
      sidebarOpen: true,
      notifications: [],

      updateSettings: (newSettings) => {
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        }));
      },

      toggleSidebar: () => {
        set((state) => ({ sidebarOpen: !state.sidebarOpen }));
      },

      setSidebarOpen: (open) => {
        set({ sidebarOpen: open });
      },

      addNotification: (notification) => {
        const newNotification: Notification = {
          ...notification,
          id: `notif_${Date.now()}`,
          createdAt: new Date().toISOString(),
          read: false,
        };
        set((state) => ({
          notifications: [newNotification, ...state.notifications].slice(0, 50),
        }));
      },

      markNotificationRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        }));
      },

      clearNotifications: () => {
        set({ notifications: [] });
      },
    }),
    {
      name: 'tallyhub-app-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ settings: state.settings }),
    }
  )
);

// ============================================
// Search/Filter Store
// ============================================

interface SearchState {
  searchQuery: string;
  selectedCategory: string | null;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  filters: Record<string, string | number | boolean>;
  
  // Actions
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (categoryId: string | null) => void;
  setSortBy: (sortBy: string) => void;
  setSortOrder: (order: 'asc' | 'desc') => void;
  setFilter: (key: string, value: string | number | boolean) => void;
  clearFilters: () => void;
}

export const useSearchStore = create<SearchState>()((set) => ({
  searchQuery: '',
  selectedCategory: null,
  sortBy: 'name',
  sortOrder: 'asc',
  filters: {},

  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedCategory: (categoryId) => set({ selectedCategory: categoryId }),
  setSortBy: (sortBy) => set({ sortBy }),
  setSortOrder: (order) => set({ sortOrder: order }),
  setFilter: (key, value) =>
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    })),
  clearFilters: () =>
    set({
      searchQuery: '',
      selectedCategory: null,
      sortBy: 'name',
      sortOrder: 'asc',
      filters: {},
    }),
}));

// ============================================
// UI State Store (for modals, drawers, etc.)
// ============================================

interface UIState {
  activeModal: string | null;
  modalData: Record<string, unknown> | undefined;
  activeDrawer: string | null;
  drawerData: Record<string, unknown> | undefined;
  isLoading: boolean;
  loadingMessage: string;
  
  // Actions
  openModal: (modalId: string, data?: Record<string, unknown>) => void;
  closeModal: () => void;
  openDrawer: (drawerId: string, data?: Record<string, unknown>) => void;
  closeDrawer: () => void;
  setLoading: (loading: boolean, message?: string) => void;
}

export const useUIStore = create<UIState>()((set) => ({
  activeModal: null,
  modalData: undefined,
  activeDrawer: null,
  drawerData: undefined,
  isLoading: false,
  loadingMessage: '',

  openModal: (modalId, data) =>
    set({ activeModal: modalId, modalData: data }),
  closeModal: () => set({ activeModal: null, modalData: undefined }),
  openDrawer: (drawerId, data) =>
    set({ activeDrawer: drawerId, drawerData: data }),
  closeDrawer: () => set({ activeDrawer: null, drawerData: undefined }),
  setLoading: (loading, message = '') =>
    set({ isLoading: loading, loadingMessage: message }),
}));
