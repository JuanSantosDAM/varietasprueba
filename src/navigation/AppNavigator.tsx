import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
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

const ProductsStack = createStackNavigator<ProductsStackParamList>();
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

// Navegador raíz con pestañas inferiores e iconos
export function AppNavigator() {
  // Leemos el total de unidades para actualizar dinámicamente el título de la pestaña Carrito
  const { totalItems } = useCart();

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          // Ocultamos la cabecera del Tab en Productos porque ya la gestiona su Stack interno
          headerShown: false,
          tabBarActiveTintColor: '#4338CA',
          tabBarInactiveTintColor: '#6B7280',
          tabBarIcon: ({ color, size, focused }) => {
            if (route.name === 'ProductsTab') {
              return (
                <Ionicons
                  name={focused ? 'game-controller' : 'game-controller-outline'}
                  size={size}
                  color={color}
                />
              );
            }
            return (
              <Ionicons
                name={focused ? 'cart' : 'cart-outline'}
                size={size}
                color={color}
              />
            );
          },
        })}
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