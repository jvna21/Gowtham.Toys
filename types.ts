export interface ProductStyle {
  id: string;
  name: string;
  image: string;
  extraImages?: string[];
  videoUrl?: string;
  price: number | null;
  soldOut: boolean;
  swatchColor?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  ageRange: string;
  description: string;
  featured?: boolean;
  styles: ProductStyle[];
}

export interface CartItem {
  productId: string;
  styleId: string;
  productName: string;
  styleName: string;
  image: string;
  price: number | null;
  quantity: number;
}

export interface TouchDoodle {
  id: number;
  x: number;
  y: number;
  variant: number;
  color: string;
  rotation: number;
  size: number;
}

export interface StoreCatalogData {
  products: Product[];
  categories: string[];
  adminPin: string;
}
