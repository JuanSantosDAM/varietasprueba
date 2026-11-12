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
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import rawProducts from '../data/products.json';
import { Product } from '../types/product';
import { ProductCard } from '../components/ProductCard';
import { ProductsStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<ProductsStackParamList, 'ProductsList'>;

const PAGE_SIZE = 4;

// Simula una consulta asíncrona a la base de datos JSON filtrando por nombre o descripción
async function fetchProductsByQuery(searchQuery: string): Promise<Product[]> {
  const allProducts = rawProducts as Product[];
  const normalized = searchQuery.trim().toLowerCase();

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

export const ProductsScreen: React.FC<Props> = ({ navigation }) => {
  const [inputText, setInputText] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(
    () => rawProducts as Product[]
  );
  const [isSearching, setIsSearching] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Lanza la consulta a los datos cada vez que se confirma una búsqueda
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

    return () => {
      isMounted = false;
    };
  }, [appliedQuery]);

// Calcula total de páginas y recorta los productos de la página activa
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, safePage]);

  // Dispara la consulta al pulsar el botón "Buscar"
  const handleSearch = () => {
    setAppliedQuery(inputText);
    setCurrentPage(1);
  };

  // Restablece el buscador y vuelve a mostrar todos los productos
  const handleClearSearch = () => {
    setInputText('');
    setAppliedQuery('');
    setCurrentPage(1);
  };

  // Renderiza los enlaces de paginación (usados arriba y abajo del listado)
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
      {/* Campo de búsqueda y botón de consulta */}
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

      {/* Indicador de resultados y paginación superior */}
      <Text style={styles.summaryText}>
        {filteredProducts.length} resultado(s)
        {appliedQuery ? ` para "${appliedQuery}"` : ''} · Página {safePage} de {totalPages}
      </Text>
      {renderPaginationBar()}

      {/* Listado paginado de productos o spinner durante la consulta */}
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