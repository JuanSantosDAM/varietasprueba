productts

// Categorías soportadas en la tienda
export type ProductCategory = 'console' | 'game';

// Claves válidas de imágenes locales en assets/images
export type ImageKey =
  | 'console-switch'
  | 'console-ps5'
  | 'game-zelda'
  | 'game-cyberpunk'
  | 'game-elden'
  | 'game-mario'
  | 'game-godofwar'
  | 'game-metroid';




// Campos comunes a todos los productos
interface BaseProduct {
  id: string;
  category: ProductCategory;
  name: string;
  price: number;
  description: string;
  imageKey: ImageKey;
  stock: number;
}

// Campos específicos de una consola
export interface ConsoleProduct extends BaseProduct {
  category: 'console';
  brand: string;
  storage: string;
  color: string;
  warrantyYears: number;
}


// Campos específicos de un videojuego

export interface GameProduct extends BaseProduct {
  category: 'game';
  platform: string;
  genre: string;
  pegi: number;
  releaseYear: number;
}

// Unión discriminada de producto
export type Product = ConsoleProduct | GameProduct;


// Elemento almacenado dentro del carrito
export interface CartItem {
  product: Product;
  quantity: number;
}