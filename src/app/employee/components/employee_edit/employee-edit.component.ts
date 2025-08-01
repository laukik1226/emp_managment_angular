import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { CommonModule } from '@angular/common';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-employee-edit',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-edit.component.html',
  styleUrl: './employee-edit.component.scss'
})
export class EmployeeEditComponent {
  id!: number;
  empForm!:FormGroup;
  constructor(private fb:FormBuilder, private route:ActivatedRoute, private router:Router, private empService: EmployeeService){}

  ngOnInit():void{
    this.empForm = this.fb.group({
      name:['', Validators.required],
      email:['', [Validators.required, Validators.email]],
      mobile:[''],
      designation:['']
    });

    this.id = this.route.snapshot.params['id'];
    this.empService.getEmployeeById(this.id).subscribe(emp=>{
      this.empForm.patchValue(emp);
    })
  }
  get f(){
    return this.empForm.controls;
  }

  onSubmit(){
    if(this.empForm.valid){
      this.empService.updateEmp(this.id, this.empForm.value).subscribe({
        next:()=>{
          alert('employee updated succfully!');
          this.router.navigate(['/employees']);
        },
        error:(err) =>{
          console.error(err);
          alert('Update failed');
        }
      });
    }
  };

  onCancel(){
    this.empForm.reset();
    this.router.navigate(['/employees']);
  }

 

}
