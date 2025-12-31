
export type PaymentMethod = 'PIX' | 'CARD' | 'CASH';

export interface Product {
  id: string;
  name: string;
  photo: string | null;
  costPrice: number;
  sellingPrice: number;
  stock: number;
}

export interface Sale {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  totalPrice: number;
  totalCost: number;
  totalBasePrice: number;
  date: string;
  customerName: string;
  paymentMethod: PaymentMethod;
  synced?: boolean;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  action: string;
  type: 'sale' | 'product' | 'system' | 'sync';
}

export interface SyncConfig {
  webhookUrl: string;
  autoSync: boolean;
  lastSync?: string;
}

export enum Tab {
  Inventory = 'inventory',
  Sales = 'sales',
  Reports = 'reports'
}
