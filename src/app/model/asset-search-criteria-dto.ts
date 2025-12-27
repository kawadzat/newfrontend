export class AssetSearchCriteriaDTO {
    assetDisc!: string;
    assetNumber!: string;
    invoiceNumber!: string;
    location!: string;
    officeLocation!: string;
    date!:string | Date;
    assetType!: string | null;
    initialRemarks!: string | null;
    limit = 10;
    offset = 0
}