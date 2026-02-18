import { Component } from '@angular/core';
import { RestcountryService } from '../restcountry.service';
import { Country } from '../restcountry.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-country-display',
  templateUrl: './country-display.component.html',
  styleUrls: ['./country-display.component.css']
})
export class CountryDisplayComponent {

  constructor(private countrySrv : RestcountryService){}

  searchType = 'name';
  searchValue = '';
  countries : Country[] = [];
  loading = false;
  error = false;

  search(){
    if(!this.searchValue.trim()) return;
    this.loading = true;
    this.error = false;

    let req : Observable<Country[]>;
    switch(this.searchType){
      case 'name':
        req = this.countrySrv.getCountriesByName(this.searchValue);
        break;
      
      case 'code':
        req = this.countrySrv.getCountriesByCode(this.searchValue.toUpperCase());
        break;
              
      case 'region':
        req = this.countrySrv.getCountriesByRegion(this.searchValue);
        break;
          
      case 'capital':
        req = this.countrySrv.getCountriesByCapital(this.searchValue);
        break;
              
      default :
        this.loading = false;
        this.error = true;
        return;
    }

    req.subscribe({
      next : (data) => {
        this.countries = data;
        this.loading = false;
      },
      error : () => {
        this.countries = [];
        this.error = true;
        this.loading = false;
      }
  })
  }

}
