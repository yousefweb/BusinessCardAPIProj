import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { BusinessCardFormComponent } from './components/business-card-form/business-card-form.component';
import { BusinessCardListComponent } from './components/business-card-list/business-card-list.component';
import { ImportCardsComponent } from './components/import-cards/import-cards.component';

@NgModule({
  declarations: [
    AppComponent,
    BusinessCardFormComponent,
    BusinessCardListComponent,
    ImportCardsComponent     // ✅ keep only the correct list component
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FormsModule,                  // ✅ for ngModel
    ReactiveFormsModule,          // ✅ for formGroup
    HttpClientModule              // ✅ for API calls
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
