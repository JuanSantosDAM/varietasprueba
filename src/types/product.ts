// Categorías permitidas en la tienda
export type ProductCategory = 'console' | 'game';

// Campos comunes que tienen todos los productos (consolas y juegos)
export interface BaseProduct {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  description: string;
  imageKey: string; // Clave que se enlaza con el require() de la imagen local en ProductCard
  stock: number;
}

// Producto específico de tipo consola (amplía BaseProduct)
export interface ConsoleProduct extends BaseProduct {
  category: 'console';
  brand: string;
  storage: string;
  color: string;
  warrantyYears: number;
}

// Producto específico de tipo videojuego (amplía BaseProduct)
export interface GameProduct extends BaseProduct {
  category: 'game';
  platform: string;
  genre: string;
  pegi: string;
  releaseYear: number;
}

// Unión discriminada: un Product siempre es o una consola o un juego
export type Product = ConsoleProduct | GameProduct;

// Elemento almacenado dentro del carrito: un producto más su cantidad
export interface CartItem {
  product: Product;
  quantity: number;
}