export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  ingredients: string[];
  size: string;
}

export interface CartItem extends Product {
  quantity: number;
  itemTotal: number;
}
