import React from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useCart } from '../context/CartContext';
import { CartItem } from '../types/product';

// Miniaturas locales para los artículos del carrito
const CART_IMAGES: Record<string, number> = {
  'console-switch': require('../../assets/images/console-switch.png'),
  'console-ps5': require('../../assets/images/console-ps5.png'),
  'game-zelda': require('../../assets/images/game-zelda.png'),
  'game-cyberpunk': require('../../assets/images/game-cyberpunk.png'),
  'game-elden': require('../../assets/images/game-elden.png'),
  'game-mario': require('../../assets/images/game-mario.png'),
  'game-godofwar': require('../../assets/images/game-godofwar.png'),
  'game-metroid': require('../../assets/images/game-metroid.png'),
};

export function CartScreen() {
  const {
    items,
    totalPrice,
    incrementQuantity,
    decrementQuantity,
    removeItemWithConfirm,
    clearCartWithConfirm,
  } = useCart();

  // Renderiza cada fila/tarjeta del carrito
  const renderCartItem = ({ item }: { item: CartItem }) => {
    const imageSource = CART_IMAGES[item.product.imageKey];
    const subtotal = item.product.price * item.quantity;

    return (
      <View style={styles.itemCard}>
        {imageSource && (
          <Image source={imageSource} style={styles.thumb} resizeMode="cover" />
        )}

        <View style={styles.itemInfo}>
          <Text style={styles.itemName} numberOfLines={2}>
            {item.product.name}
          </Text>
          <Text style={styles.unitPrice}>
            {item.product.price.toFixed(2)} € c/u
          </Text>
          <Text style={styles.subtotal}>Subtotal: {subtotal.toFixed(2)} €</Text>

          {/* Controles de cantidad y eliminación */}
          <View style={styles.actionsRow}>
            <View style={styles.qtyBox}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => decrementQuantity(item.product.id)}
              >
                <Text style={styles.qtyBtnText}>-</Text>
              </TouchableOpacity>

              <Text style={styles.qtyValue}>{item.quantity}</Text>

              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => incrementQuantity(item.product.id)}
              >
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.removeBtn}
              onPress={() =>
                removeItemWithConfirm(item.product.id, item.product.name)
              }
            >
              <Text style={styles.removeBtnText}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  // Vista cuando el carrito está vacío
  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>Tu carrito está vacío</Text>
        <Text style={styles.emptySubtitle}>
          Explora el catálogo y añade consolas o videojuegos para verlos aquí.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.product.id}
        renderItem={renderCartItem}
        contentContainerStyle={styles.listContent}
      />

      {/* Resumen inferior con total y botón para vaciar */}
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{totalPrice.toFixed(2)} €</Text>
        </View>

        <TouchableOpacity
          style={styles.clearCartBtn}
          onPress={clearCartWithConfirm}
        >
          <Text style={styles.clearCartText}>Vaciar carrito</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  thumb: {
    width: 76,
    height: 76,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  unitPrice: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  subtotal: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginTop: 4,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#4338CA',
  },
  qtyValue: {
    minWidth: 20,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  removeBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#FEE2E2',
  },
  removeBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#B91C1C',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
  },
  clearCartBtn: {
    backgroundColor: '#DC2626',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  clearCartText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});