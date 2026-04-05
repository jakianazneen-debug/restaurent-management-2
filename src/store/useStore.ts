import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface FoodItem {
  id: number;
  name: string;
  price: number;
  image: string;
  desc: string;
  category: string;
  rating: number;
  reviews: number;
  isVeg: boolean;
  ingredients: string[];
  calories: number;
  prepTime: string;
  fullDesc: string;
}

export interface CartItem extends FoodItem {
  quantity: number;
}

interface AuthState {
  isSignedIn: boolean;
  user: { name: string; email: string } | null;
  signIn: (email: string, password: string, name: string) => void;
  signOut: () => void;
}

interface CartState {
  items: CartItem[];
  addToCart: (item: FoodItem) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getCount: () => number;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isSignedIn: false,
      user: null,
      signIn: (email, _password, name) => set({ 
        isSignedIn: true, 
        user: { email, name } 
      }),
      signOut: () => set({ isSignedIn: false, user: null }),
    }),
    { name: 'auth-storage' }
  )
);

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addToCart: (item) => {
        const items = get().items;
        const existing = items.find((i) => i.id === item.id);
        if (existing) {
          set({
            items: items.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          });
        } else {
          set({ items: [...items, { ...item, quantity: 1 }] });
        }
      },
      removeFromCart: (id) =>
        set({ items: get().items.filter((i) => i.id !== id) }),
      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(id);
        } else {
          set({
            items: get().items.map((i) =>
              i.id === id ? { ...i, quantity } : i
            ),
          });
        }
      },
      clearCart: () => set({ items: [] }),
      getTotal: () =>
        get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      getCount: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    { name: 'cart-storage' }
  )
);
