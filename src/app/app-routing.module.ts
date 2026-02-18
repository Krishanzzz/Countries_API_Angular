import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { CountryDisplayComponent } from './country-display/country-display.component';

const routes: Routes = [
  {path:'',component : AboutComponent},
  {path:'countries',component : CountryDisplayComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
