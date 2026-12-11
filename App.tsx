// Debe importarse al inicio para que funcionen los gestos de navegación tipo Stack
import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { CartProvider } from './src/context/CartContext';
import { AppNavigator } from './src/navigation/AppNavigator';

// Punto de entrada principal de la aplicación Varietas
export default function App() {
  return (
    // CartProvider comparte el estado global del carrito en toda la app
    <CartProvider>
      <StatusBar style="auto" />
      <AppNavigator />
    </CartProvider>
  );
}