export interface License {
  id?: number;
  licenseName: string;
  licenseKey: string;
  description?: string;
  purchaseDate?: string; // ISO string
  installationDate?: string; // ISO string
  expiryDate?: string; // ISO string
  licenseType?: string; // PERPETUAL, SUBSCRIPTION, TRIAL, etc.
  status: LicenseStatus;
  supplier?: string;
  vendor?: string;
  numberOfSeats?: number;
  price?: number;
  currency?: string;
  version?: string;
  installationPath?: string;
  filePath?: string;
  assignedTo?: string;
  assignedEmail?: string;
  department?: string;
  station?: string;
  notes?: string;
  createdAt?: string; // ISO string
  
  // Laptop information
  laptopId?: number;
  laptopSerialNumber?: string;
  laptopManufacturer?: string;
  laptopAssertType?: string;
  laptop?: any; // Laptop entity reference
  
  // Additional computed fields
  isLicenseExpired?: boolean;
  isActive?: boolean;
  isExpiringSoon?: boolean;
  daysUntilExpiration?: number;
  urgencyLevel?: string;
  formattedExpirationDate?: string;
}

export enum LicenseStatus {
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
  SUSPENDED = 'SUSPENDED',
  PENDING = 'PENDING',
  INACTIVE = 'INACTIVE'
} 