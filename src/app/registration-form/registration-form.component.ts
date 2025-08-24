import { Component } from '@angular/core';
import { NgModel } from '@angular/forms';


@Component({
  selector: 'app-registration-form',
  templateUrl: './registration-form.component.html',
  styleUrls: ['./registration-form.component.css'],
})
export class RegistrationFormComponent {
  DetailsAboutStudentName(studetndetails:NgModel , stuEmail:NgModel){
          console.log(studetndetails);       // object
          console.log(studetndetails.errors)  // errors


          console.log(stuEmail);       // object
          console.log(stuEmail.errors)  // errors
  }

}
