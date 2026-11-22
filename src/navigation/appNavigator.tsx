import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Product } from '../types/product';
import { ProductsScreen } from '../screens/ProductsScreen';
import { ProductDetailScreen } from '../screens/ProductDetailScreen';
import { CartScreen } from '../screens/CartScreen';
import { useCart } from '../context/CartContext';

// Parámetros tipados de las rutas del catálogo
export type ProductsStackParamList = {
  ProductsList: undefined;
  ProductDetail: { product: Product };
};

type RootTabParamList = {
  StoreTab: undefined;
  CartTab: undefined;
};

const ProductsStack = createNativeStackNavigator<ProductsStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

// Stack interno para navegar entre el catálogo de Varietas y el detalle
const ProductsStackNavigator: React.FC = () => {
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
};
// Navegación principal por pestañas inferiores (Productos y Carrito)
export const AppNavigator: React.FC = () => {
  const { totalItems } = useCart();

  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen
          name="StoreTab"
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
};