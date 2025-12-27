export interface SslCertificate {
  id: number;
  purchaseDate: string | Date | null;
  category: string | null;
  plan: string | null;
  validity: string | null;
  vendor: string | null;
  supplier: string | null;
  expiryDate: string | Date | null;
  domainName: string | null;
  certificateSerialNumber: string | null;
  notes: string | null;
}



