import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useCart } from '../context/CartContext';
import { Product } from '../types/product';
import { ProductsScreen } from '../screens/ProductsScreen';
import { ProductDetailScreen } from '../screens/ProductDetailScreen';
import { CartScreen } from '../screens/CartScreen';

// Rutas dentro del stack de productos
export type ProductsStackParamList = {
  ProductsList: undefined;
  ProductDetail: { product: Product };
};

// Rutas principales de la barra inferior de pestañas
export type RootTabParamList = {
  ProductsTab: undefined;
  CartTab: undefined;
};

const ProductsStack = createNativeStackNavigator<ProductsStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

// Stack interno de la pestaña de productos
function ProductsStackNavigator() {
  return (
    <ProductsStack.Navigator>
      <ProductsStack.Screen
        name="ProductsList"
        component={ProductsScreen}
        options={{ title: 'Varietas · Tienda' }}
      />
      <ProductsStack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ title: 'Detalle del producto' }}
      />
    </ProductsStack.Navigator>
  );
}

// Navegador raíz con pestañas inferiores
export function AppNavigator() {
  const { totalItems } = useCart();

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#4338CA',
          tabBarInactiveTintColor: '#6B7280',
        }}
      >
        <Tab.Screen
          name="ProductsTab"
          component={ProductsStackNavigator}
          options={{ title: 'Productos' }}
        />
        <Tab.Screen
          name="CartTab"
          component={CartScreen}
          options={{
            headerShown: true,
            title: totalItems > 0 ? `Carrito (${totalItems})` : 'Carrito',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}