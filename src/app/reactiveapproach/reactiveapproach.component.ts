import { Component } from '@angular/core';
import { FormControl, FormGroup, NgForm, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactiveapproach',
  templateUrl: './reactiveapproach.component.html',
  styleUrls: ['./reactiveapproach.component.css']
})
export class ReactiveapproachComponent {
 studentForm = new FormGroup({
     studentCode : new FormControl('' , [Validators.minLength(3),Validators.email,Validators.pattern('^[A-Z]{3}[0-9]{3}$')]),
     firstname : new FormControl('',[Validators.required , Validators.minLength(3)]),
     lastname  : new FormControl('',[Validators.required , Validators.minLength(3)]),
     studentemail     : new FormControl('',[Validators.required ,Validators.required , Validators.email])
  })

  evtClick(){
     console.log(this.studentForm);
  }

}
