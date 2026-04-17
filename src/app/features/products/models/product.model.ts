// models/product.model.ts
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  thumbnail: string;
  images?: Array<string>;
  shippingInformation? : string;
  warranty? : string;
}


