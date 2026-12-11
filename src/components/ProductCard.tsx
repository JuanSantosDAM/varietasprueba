import React from 'react';
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Product } from '../types/product';

// Mapa estático de imágenes locales: React Native exige rutas fijas en require() para empaquetarlas
export const PRODUCT_IMAGES: Record<string, ImageSourcePropType> = {
  'console-switch': require('../../assets/images/console-switch.png'),
  'console-ps5': require('../../assets/images/console-ps5.png'),
  'game-zelda': require('../../assets/images/game-zelda.png'),
  'game-cyberpunk': require('../../assets/images/game-cyberpunk.png'),
  'game-elden': require('../../assets/images/game-elden.png'),
  'game-mario': require('../../assets/images/game-mario.png'),
  'game-godofwar': require('../../assets/images/game-godofwar.png'),
  'game-metroid': require('../../assets/images/game-metroid.png'),
};

interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
}

// Tarjeta reutilizable que muestra un resumen del producto en el catálogo
export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress }) => {
  const imageSource = PRODUCT_IMAGES[product.imageKey];

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => onPress(product)}
    >
      {imageSource && (
        <Image source={imageSource} style={styles.image} resizeMode="cover" />
      )}

      {/* Información principal: categoría, nombre, descripción breve y precio */}
      <View style={styles.info}>
        <Text style={styles.category}>
          {product.category === 'console' ? 'CONSOLA' : 'VIDEOJUEGO'}
        </Text>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {product.description}
        </Text>
        <Text style={styles.price}>{product.price.toFixed(2)} €</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 10,
    backgroundColor: '#F1F5F9',
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  category: {
    fontSize: 11,
    fontWeight: '700',
    color: '#3B49DF',
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 2,
  },
  description: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F766E',
    marginTop: 6,
  },
});