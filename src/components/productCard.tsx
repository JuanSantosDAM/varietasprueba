import React from 'react';
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ImageKey, Product } from '../types/product';

// Asocia cada clave del JSON con su imagen local dentro de assets/images
export const PRODUCT_IMAGES: Record<ImageKey, ImageSourcePropType> = {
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

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress }) => {
  const badgeText = product.category === 'console' ? 'CONSOLA' : 'VIDEOJUEGO';

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(product)}
      activeOpacity={0.8}
    >
      <Image
        source={PRODUCT_IMAGES[product.imageKey]}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <View style={styles.badgeRow}>
          <Text style={styles.badge}>{badgeText}</Text>
          <Text style={styles.stock}>Stock: {product.stock}</Text>
        </View>
        <Text style={styles.title} numberOfLines={2}>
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
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  image: {
    width: 92,
    height: 92,
    borderRadius: 8,
    backgroundColor: '#EEF2F6',
  },
  content: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#3B49DF',
    backgroundColor: '#ECEEFE',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  stock: {
    fontSize: 12,
    color: '#64748B',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 4,
  },
  description: {
    fontSize: 13,
    color: '#475569',
    marginTop: 2,
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F766E',
    marginTop: 6,
  },
});