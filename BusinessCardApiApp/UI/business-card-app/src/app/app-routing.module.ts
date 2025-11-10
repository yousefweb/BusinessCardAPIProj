
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BusinessCardListComponent } from './components/business-card-list/business-card-list.component';
import { BusinessCardFormComponent } from './components/business-card-form/business-card-form.component';
import { ImportCardsComponent } from './components/import-cards/import-cards.component';


const routes: Routes = [
    { path: '', component: BusinessCardListComponent },
  { path: 'add', component: BusinessCardFormComponent },
  { path: 'import', component: ImportCardsComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],  
  exports: [RouterModule]
})
export class AppRoutingModule {}
