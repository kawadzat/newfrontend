export interface Itaudit {
    createdDate: string;
    lastModifiedBy: string;
    lastModifiedDate: string;
    inspections?: any[]; // Assuming inspections is an array, adjust the type as necessary
    expanded?: boolean;
}
