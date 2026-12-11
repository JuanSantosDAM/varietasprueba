import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import rawProducts from '../data/products.json';
import { Product } from '../types/product';
import { ProductCard } from '../components/ProductCard';
import { ProductsStackParamList } from '../navigation/AppNavigator';

type Props = StackScreenProps<ProductsStackParamList, 'ProductsList'>;

// Número de productos mostrados por cada página del catálogo
const PAGE_SIZE = 4;

// Simula una búsqueda asíncrona en el catálogo filtrando por nombre o descripción
async function fetchProductsByQuery(searchQuery: string): Promise<Product[]> {
  const allProducts = rawProducts as Product[];
  const normalized = searchQuery.trim().toLowerCase();

  // Pequeña pausa artificial para simular latencia de red y mostrar el indicador de carga
  await new Promise<void>((resolve) => setTimeout(resolve, 120));

  if (!normalized) {
    return allProducts;
  }

  return allProducts.filter(
    (item) =>
      item.name.toLowerCase().includes(normalized) ||
      item.description.toLowerCase().includes(normalized)
  );
}

// Pantalla principal del catálogo con buscador, paginación y listado de productos
export const ProductsScreen: React.FC<Props> = ({ navigation }) => {
  // inputText guarda lo que escribe el usuario; appliedQuery es el término ya confirmado al buscar
  const [inputText, setInputText] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(
    () => rawProducts as Product[]
  );
  const [isSearching, setIsSearching] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Ejecuta la búsqueda cada vez que cambia el filtro aplicado
  useEffect(() => {
    let isMounted = true;
    setIsSearching(true);

    fetchProductsByQuery(appliedQuery)
      .then((results) => {
        if (isMounted) {
          setFilteredProducts(results);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsSearching(false);
        }
      });

    // Evita actualizar el estado si la pantalla se desmonta antes de terminar
    return () => {
      isMounted = false;
    };
  }, [appliedQuery]);

  // Cálculo de páginas totales y recorte de los productos visibles en la página actual
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, safePage]);

  // Aplica la búsqueda y vuelve siempre a la página 1
  const handleSearch = () => {
    setAppliedQuery(inputText);
    setCurrentPage(1);
  };

  // Restablece el buscador y muestra de nuevo todo el catálogo
  const handleClearSearch = () => {
    setInputText('');
    setAppliedQuery('');
    setCurrentPage(1);
  };

  // Barra reutilizable de paginación (se muestra arriba y al pie del listado)
  const renderPaginationBar = () => {
    if (filteredProducts.length === 0) return null;

    const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

    return (
      <View style={styles.paginationBar}>
        <TouchableOpacity
          style={[styles.pageArrow, safePage === 1 && styles.disabledBtn]}
          disabled={safePage === 1}
          onPress={() => setCurrentPage((p) => Math.max(1, p - 1))}
        >
          <Text style={styles.pageArrowText}>Anterior</Text>
        </TouchableOpacity>

        <View style={styles.pageNumbers}>
          {pages.map((page) => {
            const active = page === safePage;
            return (
              <TouchableOpacity
                key={page}
                style={[styles.pageBtn, active && styles.pageBtnActive]}
                onPress={() => setCurrentPage(page)}
              >
                <Text style={[styles.pageBtnText, active && styles.pageBtnTextActive]}>
                  {page}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={[styles.pageArrow, safePage === totalPages && styles.disabledBtn]}
          disabled={safePage === totalPages}
          onPress={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
        >
          <Text style={styles.pageArrowText}>Siguiente</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Barra de búsqueda con botón de buscar y botón condicional de limpiar */}
      <View style={styles.searchBox}>
        <TextInput
          style={styles.input}
          placeholder="Buscar videojuego o consola..."
          placeholderTextColor="#94A3B8"
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        <TouchableOpacity
          style={[styles.searchBtn, isSearching && styles.disabledBtn]}
          disabled={isSearching}
          onPress={handleSearch}
        >
          <Text style={styles.searchBtnText}>Buscar</Text>
        </TouchableOpacity>
        {(inputText.length > 0 || appliedQuery.length > 0) && (
          <TouchableOpacity style={styles.clearBtn} onPress={handleClearSearch}>
            <Text style={styles.clearBtnText}>Limpiar</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.summaryText}>
        {filteredProducts.length} resultado(s)
        {appliedQuery ? ` para "${appliedQuery}"` : ''} · Página {safePage} de {totalPages}
      </Text>
      {renderPaginationBar()}

      {/* Muestra indicador de carga mientras busca o el listado paginado de tarjetas */}
      {isSearching ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#3B49DF" />
          <Text style={styles.loadingText}>Consultando catálogo...</Text>
        </View>
      ) : (
        <FlatList
          data={paginatedProducts}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={(selected) =>
                navigation.navigate('ProductDetail', { product: selected })
              }
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>No se encontraron productos</Text>
              <Text style={styles.emptySubtitle}>
                Prueba con otro término en el nombre o la descripción.
              </Text>
            </View>
          }
          ListFooterComponent={renderPaginationBar}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 14,
    paddingTop: 12,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0F172A',
  },
  searchBtn: {
    backgroundColor: '#3B49DF',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 10,
  },
  searchBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  clearBtn: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 10,
    paddingVertical: 11,
    borderRadius: 10,
  },
  clearBtnText: {
    color: '#334155',
    fontWeight: '600',
    fontSize: 13,
  },
  summaryText: {
    fontSize: 12,
    color: '#475569',
    marginTop: 10,
    marginBottom: 6,
  },
  paginationBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 8,
    gap: 6,
  },
  pageNumbers: {
    flexDirection: 'row',
    gap: 6,
  },
  pageArrow: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  pageArrowText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
  },
  pageBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    minWidth: 32,
    alignItems: 'center',
    paddingVertical: 6,
    borderRadius: 8,
  },
  pageBtnActive: {
    backgroundColor: '#3B49DF',
    borderColor: '#3B49DF',
  },
  pageBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
  },
  pageBtnTextActive: {
    color: '#FFFFFF',
  },
  disabledBtn: {
    opacity: 0.4,
  },
  loadingBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  loadingText: {
    fontSize: 14,
    color: '#475569',
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
});