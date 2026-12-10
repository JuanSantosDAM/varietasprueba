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
import { PRODUCT_IMAGES } from '../components/ProductCard';

export const CartScreen: React.FC = () => {
  const {
    items,
    totalPrice,
    incrementQuantity,
    decrementQuantity,
    removeItemWithConfirm,
    clearCartWithConfirm,
  } = useCart();

  return (
    <View style={styles.container}>
      {/* Listado de productos seleccionados en el carrito */}
      <FlatList
        data={items}
        keyExtractor={(entry) => entry.product.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const subtotal = item.product.price * item.quantity;
          return (
            <View style={styles.itemCard}>
              <Image
                source={PRODUCT_IMAGES[item.product.imageKey]}
                style={styles.thumb}
              />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName} numberOfLines={2}>
                  {item.product.name}
                </Text>
                <Text style={styles.unitPrice}>
                  {item.product.price.toFixed(2)} € / ud.
                </Text>

                {/* Controles de cantidad (+/-) y botón de eliminar con confirmación */}
                <View style={styles.controlsRow}>
                  <View style={styles.qtyBox}>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => decrementQuantity(item.product.id)}
                    >
                      <Text style={styles.qtyBtnText}>-</Text>
                    </TouchableOpacity>
                    <Text style={styles.qtyText}>{item.quantity}</Text>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => incrementQuantity(item.product.id)}
                    >
                      <Text style={styles.qtyBtnText}>+</Text>
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity
                    style={styles.deleteBtn}
                    onPress={() =>
                      removeItemWithConfirm(item.product.id, item.product.name)
                    }
                  >
                    <Text style={styles.deleteBtnText}>Eliminar</Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.subtotal}>Subtotal: {subtotal.toFixed(2)} €</Text>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Tu carrito está vacío</Text>
            <Text style={styles.emptySubtitle}>
              Añade videojuegos o consolas desde la pestaña Productos.
            </Text>
          </View>
        }
      />

      {/* Resumen con precio total y botón de vaciar carrito previa confirmación */}
      {items.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total del carrito</Text>
            <Text style={styles.totalValue}>{totalPrice.toFixed(2)} €</Text>
          </View>

          <TouchableOpacity style={styles.clearButton} onPress={clearCartWithConfirm}>
            <Text style={styles.clearButtonText}>Vaciar carrito</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    padding: 14,
    paddingBottom: 24,
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  thumb: {
    width: 78,
    height: 78,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  unitPrice: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
  },
  qtyBtn: {
    paddingHorizontal: 11,
    paddingVertical: 4,
    backgroundColor: '#F1F5F9',
  },
  qtyBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  qtyText: {
    paddingHorizontal: 12,
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  deleteBtn: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  deleteBtnText: {
    color: '#B91C1C',
    fontWeight: '700',
    fontSize: 12,
  },
  subtotal: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F766E',
    marginTop: 8,
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E293B',
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  totalValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F766E',
  },
  clearButton: {
    backgroundColor: '#DC2626',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});