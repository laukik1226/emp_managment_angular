import { Component } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.scss'
})
export class EmployeeListComponent {
  employees:any[] = [];

  constructor(private empService:EmployeeService, private router:Router){};

  ngOnInit(){
    this.empService.getEmployees().subscribe({
      next:(data) => (this.employees = data),
      error:(err) => console.error('Error to fetch employees', err)
    });
  };

  onEdit(id:number){
    this.router.navigate(['/employee/edit/', id]);
  }

  getAllEmployees(){
    this.empService.getEmployees().subscribe({
      next:(resp)=>{
        this.employees=resp;
      },
      error:(err)=>{
        console.error('Getting error to fetch employee', err);
      }
    });
  };

  deleteEmp(id:number){
    if(confirm('Are you sure you want to delete this employee ?')){
      this.empService.deleteEmp(id).subscribe({
        next:() => {
          alert('Employee Deleted Successfully!');
          this.getAllEmployees();
        },
        error:(err)=>{
          console.error(err);
          alert("Delete Faild");
        }
      });
    };
  };
}
