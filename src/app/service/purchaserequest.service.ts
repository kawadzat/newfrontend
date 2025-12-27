import { Observable } from 'rxjs';
import { CustomHttpRespone } from '../model/custom-http-response';
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class purchaserequestService {
  server: any;
  host: any = environment.apiUrl;

  constructor(private http: HttpClient) {}

  public createpurchaserequest(Form: any): Observable<any | HttpErrorResponse> {
    return this.http.post<any>(
      '${this.host}/PurchaseRequest/create',
      FormData
    );
  }

  getAllpurchaserequest() {
    const url = `${this.host}/PurchaseRequest/getAll?page=0&size=10`;
    return this.http.get<any[]>(url);
  }
  // you can contionue here


  editPurchaseRequest(id: number) {
    const url = `${this.host}/purchase-requisition/${id}`;
    return this.http.get<any[]>(url);
  }




  public adminApproval(Form: any): Observable<any | HttpErrorResponse> {
    return this.http.post<any>(
      '${this.host}/adminApproval/create',
      FormData
    );
  }



  getAllPurchaseRequests(page: number = 0, size: number = 10): Observable<any> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    return this.http.get<any[]>(`${this.host}/PurchaseRequest/getAll`, { params });
  }

  
//   editPurchaseRequest(purchaserequest:purchaserequest):Observable<purchaserequest>{

//   return this.http.put<purchaserequest>('${this.host}/purchase-requisition/${data.id}', purchaserequest);
// }








}
