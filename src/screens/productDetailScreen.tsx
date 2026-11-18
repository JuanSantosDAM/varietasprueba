import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProductsStackParamList } from '../navigation/AppNavigator';
import { PRODUCT_IMAGES } from '../components/ProductCard';
import { useCart } from '../context/CartContext';

type Props = NativeStackScreenProps<ProductsStackParamList, 'ProductDetail'>;

export const ProductDetailScreen: React.FC<Props> = ({ route }) => {
  const { product } = route.params;
  const { addToCart } = useCart();
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Añade el producto al carrito y muestra confirmación visual temporal
  const handleAdd = () => {
    addToCart(product);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  // Genera las especificaciones según si el producto es consola o videojuego
  const specRows: Array<{ label: string; value: string }> =
    product.category === 'console'
      ? [
          { label: 'Marca', value: product.brand },
          { label: 'Almacenamiento', value: product.storage },
          { label: 'Color', value: product.color },
          { label: 'Garantía', value: `${product.warrantyYears} años` },
          { label: 'Disponibilidad', value: `${product.stock} unidades` },
        ]
      : [
          { label: 'Plataforma', value: product.platform },
          { label: 'Género', value: product.genre },
          { label: 'Clasificación PEGI', value: `PEGI ${product.pegi}` },
          { label: 'Año de lanzamiento', value: String(product.releaseYear) },
          { label: 'Disponibilidad', value: `${product.stock} unidades` },
        ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Imagen principal */}
      <Image
        source={PRODUCT_IMAGES[product.imageKey]}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Etiqueta de categoría y precio */}
      <View style={styles.headerRow}>
        <Text style={styles.categoryTag}>
          {product.category === 'console' ? 'CONSOLA' : 'VIDEOJUEGO'}
        </Text>
        <Text style={styles.price}>{product.price.toFixed(2)} €</Text>
      </View>

      {/* Título y descripción completa */}
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.description}>{product.description}</Text>

      {/* Ficha técnica específica del producto */}
      <View style={styles.specsCard}>
        <Text style={styles.specsTitle}>Especificaciones del producto</Text>
        {specRows.map((row) => (
          <View key={row.label} style={styles.specRow}>
            <Text style={styles.specLabel}>{row.label}</Text>
            <Text style={styles.specValue}>{row.value}</Text>
          </View>
        ))}
      </View>

      {/* Botón para añadir al carrito */}
      <TouchableOpacity
        style={[styles.addButton, product.stock <= 0 && styles.disabledButton]}
        disabled={product.stock <= 0}
        onPress={handleAdd}
      >
        <Text style={styles.addButtonText}>
          {product.stock <= 0
            ? 'Sin stock'
            : addedFeedback
            ? '¡Añadido al carrito!'
            : 'Añadir al carrito'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#F8FAFC',
    },
    content: {
      padding: 16,
      paddingBottom: 32,
    },
    image: {
      width: '100%',
      height: 230,
      borderRadius: 14,
      backgroundColor: '#E2E8F0',
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 14,
    },
    categoryTag: {
      fontSize: 12,
      fontWeight: '700',
      color: '#3B49DF',
      backgroundColor: '#ECEEFE',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 8,
    },
    price: {
      fontSize: 22,
      fontWeight: '800',
      color: '#0F766E',
    },
    title: {
      fontSize: 21,
      fontWeight: '800',
      color: '#0F172A',
      marginTop: 8,
    },
    description: {
      fontSize: 15,
      lineHeight: 22,
      color: '#334155',
      marginTop: 8,
    },
    specsCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: 12,
      padding: 14,
      marginTop: 18,
      borderWidth: 1,
      borderColor: '#E2E8F0',
    },
    specsTitle: {
      fontSize: 15,
      fontWeight: '700',
      color: '#0F172A',
      marginBottom: 10,
    },
    specRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 7,
      borderBottomWidth: 1,
      borderBottomColor: '#F1F5F9',
    },
    specLabel: {
      fontSize: 14,
      color: '#64748B',
    },
    specValue: {
      fontSize: 14,
      fontWeight: '600',
      color: '#0F172A',
    },
    addButton: {
      backgroundColor: '#3B49DF',
      paddingVertical: 15,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 22,
    },
    addButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '700',
    },
    disabledButton: {
      backgroundColor: '#94A3B8',
    },
  });