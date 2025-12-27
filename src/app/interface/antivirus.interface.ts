import { Laptop } from './laptop.interface';

export type AntivirusStatus = 'ACTIVE' | 'EXPIRED' | 'INACTIVE' | 'UNKNOWN';

export interface Antivirus {
  antivirusList?: [];
  antivirusId?: number;
  antivirusName: string;
  antivirusKey: string;
  renewTimeInterval?: number;
  version?: string;
  vendor?: string;
  status?: AntivirusStatus;
  isInstalled?: boolean;
  licenseExpirationDate?: string; // ISO string
  daysToExpiration?: number;
  
  // Laptop information (flat structure)
  laptopId?: number;
  laptopSerialNumber?: string;
  laptopManufacturer?: string;
  laptopAssertType?: string;
  laptopRam?: number;
  laptopProcessor?: number;
  laptopPurchaseDate?: string;
  laptopIssueDate?: string;
  laptopStatus?: string;
  laptopIssuedTo?: string;
  laptopStation?: string;
  laptopDepartment?: string;
  laptopDesignation?: string;
  laptopEmail?: string;
  laptopReplacementDate?: string;
  laptopIssueByEmail?: string;
  
  // Additional fields from API
  isLicenseExpired?: boolean;
  licenseStatus?: string;
  daysUntilExpiration?: number;
  urgencyLevel?: string;
  formattedExpirationDate?: string;
  
  // Legacy fields for backward compatibility
  id?: number;
  name?: string;
  key?: string;
  laptop?: Laptop;
} 