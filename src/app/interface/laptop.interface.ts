export interface Laptop {
maintenanceList: any;
  id?: number;
  serialNumber?: string;
  model?: string;
  manufacturer?: string;
  assertType?: string;
  ram?: number;
  processor?: number;
  issueDate?: string;
  status?: string;
  issuedTo?: string;
  email?: string;
  replacementDate?: string;
  department?: string;
  designation?: string;
  station?: string;
  purchaseDate?: string;
  imei?: string; 
  // Sales related fields
  salePrice?: number;
  currency?: string;
  warrantyPeriod?: number;
  condition?: 'NEW' | 'GOOD' | 'FAIR' | 'POOR';
  availableForSale?: boolean;
  discountPercentage?: number;
  finalPrice?: number;
  salesNotes?: string;
  // Additional fields from the other interface
  lastMaintenanceDate?: string;
  warrantyExpiryDate?: string;
  notes?: string;
  operatingSystem?: string;
  storage?: {
    type: 'SSD' | 'HDD';
    capacity: number;
  };
  graphicsCard?: string;
  batteryHealth?: number;
  location?: string;
  cost?: number;
  supplier?: string;
  warrantyProvider?: string;
}

export interface LaptopList {
  laptops: Laptop[];
  total: number;
}

export interface LaptopModel {
  id?: number;
  manufacturer: string;
  model: string;
} 