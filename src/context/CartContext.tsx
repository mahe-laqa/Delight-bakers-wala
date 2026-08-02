"use client";

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from "react";
import { CartItem, Product } from "@/types";

interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}

type CartAction =
  | { type: "ADD_TO_CART"; payload: { product: Product; quantity: number; flavor?: string; size?: string } }
  | { type: "REMOVE_FROM_CART"; payload: { id: string; flavor?: string; size?: string } }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number; flavor?: string; size?: string } }
  | { type: "REHYDRATE_CART"; payload: CartState }
  | { type: "CLEAR_CART" };

const initialState: CartState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const { product, quantity, flavor, size } = action.payload;
      const existingItemIndex = state.items.findIndex(
        (item) => item.id === product.id && item.selectedFlavor === flavor && item.selectedSize === size
      );

      let newItems;
      if (existingItemIndex > -1) {
        newItems = [...state.items];
        newItems[existingItemIndex].quantity += quantity;
      } else {
        newItems = [...state.items, { ...product, quantity, selectedFlavor: flavor, selectedSize: size }];
      }

      const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
      const totalPrice = newItems.reduce((sum, item) => sum + (item.discounted_price || item.price) * item.quantity, 0);

      return { items: newItems, totalItems, totalPrice };
    }

    case "REMOVE_FROM_CART": {
      const { id, flavor, size } = action.payload;
      const newItems = state.items.filter(
        (item) => !(item.id === id && item.selectedFlavor === flavor && item.selectedSize === size)
      );

      const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
      const totalPrice = newItems.reduce((sum, item) => sum + (item.discounted_price || item.price) * item.quantity, 0);

      return { items: newItems, totalItems, totalPrice };
    }

    case "UPDATE_QUANTITY": {
      const { id, quantity, flavor, size } = action.payload;
      const newItems = state.items.map((item) => {
        if (item.id === id && item.selectedFlavor === flavor && item.selectedSize === size) {
          return { ...item, quantity };
        }
        return item;
      });

      const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
      const totalPrice = newItems.reduce((sum, item) => sum + (item.discounted_price || item.price) * item.quantity, 0);

      return { items: newItems, totalItems, totalPrice };
    }

    case "REHYDRATE_CART":
      return action.payload;

    case "CLEAR_CART":
      return initialState;

    default:
      return state;
  }
};

const CartContext = createContext<{
  state: CartState;
  addToCart: (product: Product, quantity: number, flavor?: string, size?: string) => void;
  removeFromCart: (id: string, flavor?: string, size?: string) => void;
  updateQuantity: (id: string, quantity: number, flavor?: string, size?: string) => void;
  clearCart: () => void;
} | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("bake_delight_cart");
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        if (parsedCart && Array.isArray(parsedCart.items)) {
          dispatch({ type: "REHYDRATE_CART", payload: parsedCart });
        }
      } catch (e) {
        console.error("Failed to parse cart from localStorage", e);
      }
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    if (state !== initialState) {
      localStorage.setItem("bake_delight_cart", JSON.stringify(state));
    }
  }, [state]);

  const addToCart = (product: Product, quantity: number, flavor?: string, size?: string) => {
    dispatch({ type: "ADD_TO_CART", payload: { product, quantity, flavor, size } });
  };

  const removeFromCart = (id: string, flavor?: string, size?: string) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: { id, flavor, size } });
  };

  const updateQuantity = (id: string, quantity: number, flavor?: string, size?: string) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity, flavor, size } });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  return (
    <CartContext.Provider value={{ state, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
