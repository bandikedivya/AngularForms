import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { RegistrationFormComponent } from './registration-form/registration-form.component';
import { FormsModule } from '@angular/forms';
import { TdapproachComponent } from './tdapproach/tdapproach.component';
import { ReactiveapproachComponent } from './reactiveapproach/reactiveapproach.component';

@NgModule({
  declarations: [
    AppComponent,
    RegistrationFormComponent,
    TdapproachComponent,
    ReactiveapproachComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
