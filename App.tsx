import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { CartProvider } from './src/context/CartContext';
import { AppNavigator } from './src/navigation/AppNavigator';

// Punto de entrada principal de la aplicación Varietas
export default function App() {
  return (
    <CartProvider>
      <StatusBar style="auto" />
      <AppNavigator />
    </CartProvider>
  );
}