import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-add',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-add.component.html',
  styleUrl: './employee-add.component.scss'
})
export class EmployeeAddComponent {
  empForm!: FormGroup;  
  constructor(private fb:FormBuilder, private empService:EmployeeService, private router:Router){}

    ngOnInit():void{
      this.empForm = this.fb.group({
        name:['', Validators.required],
        email:['', [Validators.required, Validators.email]],
        mobile:[''],
        designation:['']
      });
    }

  get f(){
    return this.empForm.controls;
  }

  onSubmit(){
    if(this.empForm.valid){
      this.empService.addEmployee(this.empForm.value).subscribe({
        next:(res)=>{
          alert('Employee addedd successfulyy!');
          this.router.navigate(['/employees']);
        },
        error:(err)=>{
          console.error(err);
          alert('Error adding employee!');
        }
      });
    }
  }
  onCancel(){
    this.router.navigate(['employees']);
  }
}
