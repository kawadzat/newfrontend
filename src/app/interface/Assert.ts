

export interface  Assert{ 
    id: number;
    dateOfReceipt: Date;
    assetDisc: string;
    assetNumber: string;
    serialNum: string;
    invoiceNum: string;
    location: string;
    quantity: string;
    remarks: string;
    movable:boolean;
    

}

export interface Asset {
  movable: boolean;
  id: number;
  date: Date; // Assuming you're using ISO string format for dates
  assetDisc: string;
  assetNumber: any;
  serialNumber: string;
  invoiceNumber: string;
  assertType: any;
  location: any;
  quantity: number;
  initialRemarks: any;
  selectedStationID:number;
  
 }
 
export interface Parent {
    id: number;
    name: string;
    expanded?: boolean;
    children?: Child[];
  }
  export interface Child {
    id: number;
    name: string;
    someProperty:string;
    
  }