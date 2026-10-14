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