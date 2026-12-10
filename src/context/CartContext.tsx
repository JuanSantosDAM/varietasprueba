import React, { createContext, useContext, useMemo, useState } from 'react';
import { CartItem, Product } from '../types/product';
import { confirmAction } from '../utils/confirm';

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addToCart: (product: Product, quantity?: number) => void;
  incrementQuantity: (productId: string) => void;
  decrementQuantity: (productId: string) => void;
  removeItemWithConfirm: (productId: string, productName: string) => void;
  clearCartWithConfirm: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  // Añade un producto o suma cantidad si ya estaba en el carrito
  const addToCart = (product: Product, quantity = 1) => {
    if (quantity <= 0) return;

    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { product, quantity }];
    });
  };

  // Incrementa en 1 la unidad de un producto del carrito
  const incrementQuantity = (productId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrementa en 1 la unidad; si llega a 0, elimina el producto del carrito
  const decrementQuantity = (productId: string) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Pide confirmación antes de eliminar un producto concreto del carrito
  const removeItemWithConfirm = (productId: string, productName: string) => {
    confirmAction({
      title: 'Eliminar producto',
      message: `¿Quieres quitar "${productName}" del carrito?`,
      confirmText: 'Eliminar',
      cancelText: 'Cancelar',
      destructive: true,
      onConfirm: () => {
        setItems((prev) => prev.filter((item) => item.product.id !== productId));
      },
    });
  };

  // Pide confirmación antes de vaciar todo el carrito
  const clearCartWithConfirm = () => {
    if (items.length === 0) return;

    confirmAction({
      title: 'Vaciar carrito',
      message: '¿Seguro que quieres eliminar todos los productos del carrito?',
      confirmText: 'Vaciar',
      cancelText: 'Cancelar',
      destructive: true,
      onConfirm: () => {
        setItems([]);
      },
    });
  };

  // Suma total de unidades en el carrito
  const totalItems = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  // Importe total acumulado del carrito
  const totalPrice = useMemo(
    () => items.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalItems,
      totalPrice,
      addToCart,
      incrementQuantity,
      decrementQuantity,
      removeItemWithConfirm,
      clearCartWithConfirm,
    }),
    [items, totalItems, totalPrice]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Hook para consumir el contexto del carrito con validación de proveedor
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart debe utilizarse dentro de un CartProvider');
  }
  return ctx;
}