export interface ProductColor {
  code: string;
  img: string;
}

export interface Product {
  id: number;
  title: string;
  price: string;
  colors: ProductColor[];
}

export interface NavItem {
  title: string;
  href?: string;
}