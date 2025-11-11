//TODO - Finish Product Interface

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice: number;
  categoryId: string;
  sellerId: string;
  images: string[];
  stock: number;
  sku: string;
  status: "active";
  featured: boolean;
  rating: number;
  reviewCount: number;
  tags: string[];
  specifications: {
    storage: string;
    color: string;
    screen: string;
    processor: string;
  };
  createdAt: string;
  updatedAt: string;
}
