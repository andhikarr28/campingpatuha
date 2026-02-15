export interface Product {
  id: string;
  name: string;
  code: string;
  price: number;
  stock: number;
  minimumStock: number;
  historicalSales: number[];
}

export interface Supplier {
  id: string;
  name: string;
  address: string;
  phone: string;
}

export interface Sale {
  id: string;
  productId: string;
  productName?: string;
  quantity: number;
  totalPrice: number;
  date: Date;
  source: 'Offline' | 'Marketplace';
}

export interface Purchase {
  id: string;
  productId: string;
  productName?: string;
  supplierId: string;
  supplierName?: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  date: Date;
}
