import type { Product, Supplier, Sale, Purchase } from '@/lib/types';

export const products: Product[] = [
  {
    id: 'prod_001',
    name: 'Explorer 2-Person Tent',
    code: 'TENT-EXP2',
    price: 149.99,
    stock: 25,
    minimumStock: 10,
    historicalSales: [15, 12, 18, 20, 14, 22, 10, 13, 17, 19, 21, 16],
  },
  {
    id: 'prod_002',
    name: 'Trailblazer 65L Backpack',
    code: 'PACK-TR65',
    price: 89.99,
    stock: 8,
    minimumStock: 15,
    historicalSales: [25, 30, 22, 28, 35, 20, 26, 33, 29, 24, 31, 27],
  },
  {
    id: 'prod_003',
    name: 'Summit All-Season Sleeping Bag',
    code: 'SLEEP-SUMAS',
    price: 120.0,
    stock: 40,
    minimumStock: 20,
    historicalSales: [10, 8, 12, 15, 9, 11, 14, 7, 13, 16, 6, 10],
  },
  {
    id: 'prod_004',
    name: 'Portable Camping Stove',
    code: 'STOVE-PORT',
    price: 45.5,
    stock: 50,
    minimumStock: 25,
    historicalSales: [40, 45, 38, 42, 50, 35, 48, 41, 39, 46, 43, 47],
  },
  {
    id: 'prod_005',
    name: 'Trekker Pro Hiking Boots',
    code: 'BOOT-TRKP',
    price: 180.0,
    stock: 5,
    minimumStock: 10,
    historicalSales: [18, 22, 15, 20, 25, 17, 19, 21, 23, 16, 24, 14],
  },
];

export const suppliers: Supplier[] = [
  {
    id: 'sup_001',
    name: 'Outdoor Gear Inc.',
    address: '123 Mountain View Rd, Denver, CO',
    phone: '303-555-0101',
  },
  {
    id: 'sup_002',
    name: 'Adventure Supplies Co.',
    address: '456 River Side Ave, Seattle, WA',
    phone: '206-555-0102',
  },
  {
    id: 'sup_003',
    name: 'Global Trekking Goods',
    address: '789 Forest Ln, Portland, OR',
    phone: '503-555-0103',
  },
];

export const sales: Sale[] = [
  { id: 'sale_001', productId: 'prod_001', quantity: 1, totalPrice: 149.99, date: new Date('2024-05-01'), source: 'Offline' },
  { id: 'sale_002', productId: 'prod_002', quantity: 2, totalPrice: 179.98, date: new Date('2024-05-03'), source: 'Marketplace' },
  { id: 'sale_003', productId: 'prod_004', quantity: 1, totalPrice: 45.50, date: new Date('2024-05-05'), source: 'Offline' },
  { id: 'sale_004', productId: 'prod_001', quantity: 1, totalPrice: 149.99, date: new Date('2024-05-10'), source: 'Marketplace' },
  { id: 'sale_005', productId: 'prod_003', quantity: 1, totalPrice: 120.00, date: new Date('2024-05-12'), source: 'Offline' },
];

export const purchases: Purchase[] = [
  { id: 'pur_001', productId: 'prod_001', supplierId: 'sup_001', quantity: 20, unitPrice: 80.00, totalPrice: 1600.00, date: new Date('2024-04-15') },
  { id: 'pur_002', productId: 'prod_002', supplierId: 'sup_002', quantity: 30, unitPrice: 50.00, totalPrice: 1500.00, date: new Date('2024-04-20') },
  { id: 'pur_003', productId: 'prod_005', supplierId: 'sup_003', quantity: 15, unitPrice: 100.00, totalPrice: 1500.00, date: new Date('2024-04-25') },
];
