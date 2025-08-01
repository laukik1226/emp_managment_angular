import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = "http://localhost:8000/api/users";

  constructor(private http:HttpClient) { }

  register(data: any): Observable<any> {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('user_name', data.user_name);
    formData.append('password', data.password);
    formData.append('email', data.email);
    formData.append('designation', data.designation);
    formData.append('user_role', data.user_role);
    formData.append('doj', data.doj);
    formData.append('empImg', data.empImg);
    return this.http.post(`${this.apiUrl}/register`, formData);
  }

  updateUser(data:any): Observable<any>{
    const formData = new FormData();
    const id = data.id;
    formData.append('_method','PUT');
    formData.append('name', data.name);
    formData.append('user_name', data.user_name);
    data.password ? formData.append('password', data.password) : '';
    formData.append('email', data.email);
    formData.append('designation', data.designation);
    formData.append('user_role', data.user_role);
    formData.append('doj', data.doj);
    data.empImg ? formData.append('empImg', data.empImg) : '';
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      'Authorization' : `Bearer ${token}`,
    });
    
    return this.http.post(`${this.apiUrl}/updateUser/${id}`, formData, {headers});
  }
  get_users(data?: string): Observable<any[]> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  
    let params = new HttpParams();
    if (data) {
      params = params.set('data', JSON.stringify(data));

    }
  
    return this.http.get<any[]>(`${this.apiUrl}/getUsers`, { headers, params });
  }

  getUserById(id:number): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      'Authorization' :  `Bearer ${token}`
    });
    let params  = new HttpParams();
    if(id){
      params = params.set('id', id);
    }
    return this.http.get<any>(`${this.apiUrl}/getUserById/${id}`);
  };

  deleteUser(id:number):Observable<any[]>{
    return this.http.delete<any[]>(`${this.apiUrl}/${id}`);
  }
  
  
  
}
