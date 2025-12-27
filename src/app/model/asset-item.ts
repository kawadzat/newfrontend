export interface AssetItem {
    createdDate: string
    lastModifiedBy: string
    lastModifiedDate: string
    id: number
    date: string
    assetDisc: string
    assetNumber: string
    serialNumber: string
    invoiceNumber: string
    assertType: string
    location: string
    officeLocation: OfficeLocation
    initialRemarks: string
    inspections: any[]
    preparedBy: PreparedBy
  }
  
  export interface OfficeLocation {
    id: number
    name: string
  }
  
  export interface PreparedBy {
    id: number
    firstName: string
    lastName: string
    email: string
    password: string
    phone: any
    title: any
    bio: any
    imageUrl: any
    enabled: boolean
    projectSize: number
    createdAt: string
    roles: Role[]
    usingMfa: boolean
    notLocked: boolean
    stationAssigned: boolean
  }
  
  export interface Role {
    id: number
    userId: number
    role: Role2
    active: boolean
    createdDate: string
  }
  
  export interface Role2 {
    id: number
    name: string
    permission: string
  }
  