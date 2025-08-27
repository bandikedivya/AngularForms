import { Component } from '@angular/core';
import { NgModel } from '@angular/forms';

@Component({
  selector: 'app-tdapproach',
  templateUrl: './tdapproach.component.html',
  styleUrls: ['./tdapproach.component.css']
})
export class TdapproachComponent {
  studetails = {
    firstname : "",
    password : "",
    email: "",
    message: ""
  }
  studentmessage: string = ''; 
  
  DetailsAboutStudentName(registrationForm: any){
    console.log(registrationForm)
          // console.log(studetndetails);       // object
          // console.log(studetndetails.errors)  // errors


          // console.log(stuEmail);       // object
          // console.log(stuEmail.errors)  // errors

          // console.log(studentmessage);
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
