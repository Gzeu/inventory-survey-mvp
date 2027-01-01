// TypeScript interfaces for Inventory Survey MVP

export interface InventoryItem {
  id: number;
  sku: string;
  name: string;
  category: Category;
  quantity: number;
  price: number;
  location: string;
  reorderLevel: number;
  notes?: string;
  createdAt: string;
}

export type Category = 'Electronics' | 'Furniture' | 'Supplies' | 'Clothing' | 'Other';

export const CATEGORIES: readonly Category[] = [
  'Electronics',
  'Furniture',
  'Supplies',
  'Clothing',
  'Other'
] as const;

export interface SurveyResponse {
  id: number;
  q1: '1' | '2' | '3' | '4' | '5';
  q2: 'yes' | 'no' | 'partial';
  q3: '1' | '2' | '3' | '4' | '5';
  comments?: string;
  timestamp: string;
  date: string;
}

export interface Activity {
  id: string | number;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
}

export interface AppState {
  inventory: InventoryItem[];
  surveys: SurveyResponse[];
  activities: Activity[];
}

export interface DashboardStats {
  totalItems: number;
  inventoryValue: number;
  lowStockCount: number;
  surveyCount: number;
  totalCategories: number;
  avgPrice: number;
  locationsCount: number;
  lastSurvey: string | null;
}

export interface ExportOptions {
  fromDate?: Date | string;
  toDate?: Date | string;
  includeInventory: boolean;
  includeSurveys: boolean;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label?: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string | string[];
    borderWidth?: number;
    fill?: boolean;
  }[];
}
