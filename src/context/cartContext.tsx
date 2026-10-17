import React, { createContext, useContext, useMemo, useState } from 'react';
import { CartItem, Product } from '../types/product';
import { confirmAction } from '../utils/confirm';

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addToCart: (product: Product) => void;
  incrementQuantity: (productId: string) => void;
  decrementQuantity: (productId: string) => void;
  removeItemWithConfirm: (product: Product) => void;
  clearCartWithConfirm: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  // Añade un producto al carrito o incrementa su cantidad sin superar el stock
  const addToCart = (product: Product) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((entry) => entry.product.id === product.id);
      if (existingIndex === -1) {
        return [...prev, { product, quantity: 1 }];
      }

      return prev.map((entry, idx) => {
        if (idx !== existingIndex) return entry;
        const nextQty = Math.min(entry.quantity + 1, product.stock);
        return { ...entry, quantity: nextQty };
      });
    });
  };

  // Suma 1 unidad al producto indicado hasta el límite de stock
  const incrementQuantity = (productId: string) => {
    setItems((prev) =>
      prev.map((entry) => {
        if (entry.product.id !== productId) return entry;
        if (entry.quantity >= entry.product.stock) return entry;
        return { ...entry, quantity: entry.quantity + 1 };
      })
    );
  };

// Elimina un artículo del estado sin pedir confirmación (uso interno)
  const removeItemDirectly = (productId: string) => {
    setItems((prev) => prev.filter((entry) => entry.product.id !== productId));
  };

  // Resta 1 unidad; si solo queda 1, pide confirmación antes de borrarlo
  const decrementQuantity = (productId: string) => {
    const target = items.find((entry) => entry.product.id === productId);
    if (!target) return;

    if (target.quantity <= 1) {
      removeItemWithConfirm(target.product);
      return;
    }

    setItems((prev) =>
      prev.map((entry) =>
        entry.product.id === productId
          ? { ...entry, quantity: entry.quantity - 1 }
          : entry
      )
    );
  };

  // Solicita confirmación al usuario antes de eliminar un producto del carrito
  const removeItemWithConfirm = (product: Product) => {
    confirmAction(
      'Eliminar producto',
      `¿Seguro que quieres eliminar "${product.name}" del carrito?`,
      'Eliminar',
      () => removeItemDirectly(product.id)
    );
  };

  // Solicita confirmación al usuario antes de vaciar todo el carrito
  const clearCartWithConfirm = () => {
    if (items.length === 0) return;
    confirmAction(
      'Vaciar carrito',
      '¿Seguro que quieres eliminar todos los productos del carrito?',
      'Vaciar',
      () => setItems([])
    );
  };

  // Calcula el número total de unidades en el carrito
  const totalItems = useMemo(
    () => items.reduce((acc, entry) => acc + entry.quantity, 0),
    [items]
  );

  // Calcula el importe total del carrito
  const totalPrice = useMemo(
    () => items.reduce((acc, entry) => acc + entry.product.price * entry.quantity, 0),
    [items]
  );

  const value: CartContextValue = {
    items,
    totalItems,
    totalPrice,
    addToCart,
    incrementQuantity,
    decrementQuantity,
    removeItemWithConfirm,
    clearCartWithConfirm,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// Hook personalizado para consumir el carrito de forma segura
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart debe utilizarse dentro de un CartProvider');
  }
  return ctx;
}