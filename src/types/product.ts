export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  is_available: boolean;
  category: string;
  image_url: string;
  tags: string[];
  created_at: string;
};
