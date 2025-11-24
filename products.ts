export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    category: "Electronics",
    price: 89.99,
    stock: 23,
  },
  {
    id: "2",
    name: "Smart Watch",
    category: "Electronics",
    price: 199.99,
    stock: 15,
  },
  {
    id: "3",
    name: "Leather Wallet",
    category: "Accessories",
    price: 49.99,
    stock: 42,
  },
  {
    id: "4",
    name: "Cotton T-Shirt",
    category: "Clothing",
    price: 24.99,
    stock: 78,
  },
  {
    id: "5",
    name: "Stainless Steel Water Bottle",
    category: "Kitchen",
    price: 29.99,
    stock: 56,
  },
  {
    id: "6",
    name: "Yoga Mat",
    category: "Fitness",
    price: 39.99,
    stock: 31,
  },
  {
    id: "7",
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 79.99,
    stock: 19,
  },
  {
    id: "8",
    name: "Coffee Maker",
    category: "Kitchen",
    price: 129.99,
    stock: 12,
  },
  {
    id: "9",
    name: "Running Shoes",
    category: "Footwear",
    price: 119.99,
    stock: 27,
  },
  {
    id: "10",
    name: "Backpack",
    category: "Accessories",
    price: 59.99,
    stock: 38,
  },
];
