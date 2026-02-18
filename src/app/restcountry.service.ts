import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Country{
  name : {
    common:string
  };
  cca2 : string;
  region : string;
  capital: string[];
  flags: {
    png: string;
    svg: string;
    alt?: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class RestcountryService {

  private apiUrl = "https://restcountries.com/v3.1";

  constructor(private http : HttpClient) { }

  getCountriesByName(name : string):Observable<Country[]>{
    return this.http.get<Country[]>(`${this.apiUrl}/name/${name}?fields=name,cca2,region,capital,flags`);
  }

  getCountriesByCode(code : string):Observable<Country[]>{
    return this.http.get<Country[]>(`${this.apiUrl}/alpha?codes=${code}`);
  }
  
  getCountriesByRegion(region : string):Observable<Country[]>{
    return this.http.get<Country[]>(`${this.apiUrl}/region/${region}?fields=name,cca2,region,capital,flags`);
  }

  getCountriesByCapital(capital : string):Observable<Country[]>{
    return this.http.get<Country[]>(`${this.apiUrl}/capital/${capital}?fields=name,cca2,region,capital,flags`);
  }
}
