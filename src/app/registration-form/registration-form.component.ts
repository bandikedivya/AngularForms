import { Component } from '@angular/core';
import { NgModel } from '@angular/forms';


@Component({
  selector: 'app-registration-form',
  templateUrl: './registration-form.component.html',
  styleUrls: ['./registration-form.component.css'],
})
export class RegistrationFormComponent {

  studentmessage: string = ''; 
  
  DetailsAboutStudentName(studetndetails:NgModel , stuEmail:NgModel,studentmessage: NgModel, stuPassword: NgModel){
          console.log(studetndetails);       // object
          console.log(studetndetails.errors)  // errors


          console.log(stuEmail);       // object
          console.log(stuEmail.errors)  // errors

          console.log(studentmessage);
  }

 DetailsAboutForm(registrationForm:any){
     console.log(registrationForm)
 }

optionsList = [
    {
      name: 'Yes',
      value: 1,
    },
    {
      name: 'No',
      value: 1,
    },
  ];

}
