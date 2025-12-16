export type Currency = "TWD" | "USD";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  seasonal: boolean;
  colors: string[];
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
  hasVase: boolean;
  hasChocolates: boolean;
  vasePrice: number;
  chocolatesPrice: number;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  marketingConsent: boolean;
  addresses: Address[];
}

export interface Address {
  id: string;
  line1: string;
  city: string;
  zipCode: string;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: "Pending" | "Arranged" | "Out for Delivery" | "Delivered";
  items: CartItem[];
  deliveryDate: string;
  recipientName: string;
}

export interface DeliveryZone {
  zipPrefix: string;
  fee: number;
  areaName: string;
}
