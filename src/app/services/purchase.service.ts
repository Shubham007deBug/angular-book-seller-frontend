import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { RequestBaseService } from './request-base.service';
import { AuthenticationService } from './authentication.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Purchase } from '../models/purchase.model';


const API_URL = `${environment.BASE_URL}/api/purchase-history`;

@Injectable({
  providedIn: 'root'
})
export class PurchaseService extends RequestBaseService {

  constructor(authService: AuthenticationService, http: HttpClient) { 
    super(authService, http);
  }

  savePurchase(purchaseHistory: Purchase): Observable<any> {
    return this.http.post(`${API_URL}`, purchaseHistory, { headers: this.getHeaders });
  }

  getAllPurchaseHistory(): Observable<any> {
    return this.http.get(`${API_URL}`, { headers: this.getHeaders });
  }
  }
