import { create } from 'zustand';
import { Product } from '@/lib/data/mockProducts';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setIsOpen: (isOpen: boolean) => void;
  clearCart: () => void;
  getSubtotal: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  isOpen: false,
  addItem: (product) => {
    const { items } = get();
    const existing = items.find(i => i.product.id === product.id);
    if (existing) {
      set({ items: items.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i) });
    } else {
      set({ items: [...items, { product, quantity: 1 }] });
    }
  },
  removeItem: (productId) => {
    set({ items: get().items.filter(i => i.product.id !== productId) });
  },
  updateQuantity: (productId, quantity) => {
    if (quantity === 0) {
      get().removeItem(productId);
      return;
    }
    set({ items: get().items.map(i => i.product.id === productId ? { ...i, quantity } : i) });
  },
  setIsOpen: (isOpen: boolean) => set({ isOpen }),
  clearCart: () => set({ items: [] }),
  getSubtotal: () => {
    return get().items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }
}));
