import type { Product, DeliveryZone, Order, User } from "../types";

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "The Sunrise Burst",
    price: 1200,
    category: "Birthday",
    description:
      "A vibrant mix of sunflowers and orange roses, perfect for brightening any day.",
    image: "https://picsum.photos/id/106/400/400",
    seasonal: true,
    colors: ["Yellow", "Orange"],
    rating: 4.8,
  },
  {
    id: "p2",
    name: "Velvet Romance",
    price: 1800,
    category: "Anniversary",
    description:
      "Classic deep red roses arranged with baby breath and premium foliage.",
    image: "https://picsum.photos/id/1082/400/400",
    seasonal: false,
    colors: ["Red"],
    rating: 4.9,
  },
  {
    id: "p3",
    name: "Pure Serenity",
    price: 1500,
    category: "Sympathy",
    description:
      "Elegant white lilies and cream roses offering peace and comfort.",
    image: "https://picsum.photos/id/292/400/400",
    seasonal: false,
    colors: ["White"],
    rating: 4.7,
  },
  {
    id: "p4",
    name: "Spring Whisper",
    price: 950,
    category: "Just Because",
    description:
      "A delicate arrangement of pink tulips and seasonal wildflowers.",
    image: "https://picsum.photos/id/360/400/400",
    seasonal: true,
    colors: ["Pink", "Purple"],
    rating: 4.6,
  },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  { zipPrefix: "100", areaName: "Taipei City (Central)", fee: 150 },
  { zipPrefix: "104", areaName: "Taipei City (Zhongshan)", fee: 150 },
  { zipPrefix: "106", areaName: "Taipei City (Da’an)", fee: 150 },
  { zipPrefix: "110", areaName: "Taipei City (Xinyi)", fee: 150 },
  { zipPrefix: "220", areaName: "New Taipei (Banqiao)", fee: 250 },
];

// Mock function to simulate backend delivery calculation
export const calculateDeliveryFee = (zipCode: string): number | null => {
  const zone = DELIVERY_ZONES.find((z) => zipCode.startsWith(z.zipPrefix));
  return zone ? zone.fee : null;
};

export const MOCK_USER: User = {
  id: "u_12345",
  firstName: "Alex",
  lastName: "Chen",
  email: "alex.chen@example.com",
  marketingConsent: false,
  addresses: [
    {
      id: "addr_1",
      line1: "No. 1, Sec. 5, Xinyi Rd",
      city: "Taipei City",
      zipCode: "110",
    },
  ],
};

export const MOCK_ORDERS: Order[] = [
  {
    id: "ord_9988",
    date: "2023-10-15",
    total: 2450,
    status: "Delivered",
    recipientName: "Sarah Lee",
    deliveryDate: "2023-10-16",
    items: [
      {
        ...PRODUCTS[0],
        quantity: 1,
        hasVase: true,
        hasChocolates: false,
        vasePrice: 300,
        chocolatesPrice: 0,
      },
    ],
  },
];
