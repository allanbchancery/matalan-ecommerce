export interface ProductImage {
  thumbnail: string;
  largeProduct: string;
  zoom?: string;
}

export interface ProductPrice {
  price: {
    amount: string;
    currency: string;
  };
  rrp: {
    amount: string;
    currency: string;
  };
}

export interface ProductVariant {
  sku: string;
  title: string;
  price: ProductPrice;
  inStock: boolean;
  availabilityMessage: string;
  maxPerOrder?: number;
  content?: Array<{
    key: string;
    value: {
      value?: string;
      content?: {
        content: string;
      };
    };
  }>;
}

export interface Product {
  sku: string;
  title: string;
  url: string;
  images: ProductImage[];
  variants: ProductVariant[];
  brand?: {
    name: string;
  };
  reviews?: {
    total: number;
    averageScore: number;
  };
  options?: Array<{
    key: string;
    localizedKey?: string;
    choices: Array<{
      key: string;
      title: string;
    }>;
  }>;
  recommendations?: Product[];
}

export interface ProductList {
  products: Product[];
  total: number;
  hasMore: boolean;
  correctedQuery?: string;
}

export interface SearchResult {
  productList: ProductList;
  searchRedirect?: string;
}

export interface GetProductsResponse {
  search: SearchResult;
}

export interface GetProductResponse {
  product: Product;
}
