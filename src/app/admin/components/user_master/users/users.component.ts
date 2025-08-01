import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AdminService } from '../../../services/admin.service';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';

@Component({
  selector: 'app-users',
  imports: [RouterModule, CommonModule, ReactiveFormsModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent {
  users:any[] = [];
  searchForm !: FormGroup;
  searchClick = false;
  userId :string|null=null;
  alertMessage = '';

  constructor(private adminService:AdminService, private fb:FormBuilder, private router:Router, private route:ActivatedRoute){}
  ngOnInit(){
    this.adminService.get_users().subscribe({
      next:(data)=> { this.users = data;},
      error:(err)=>console.error(err)
    });

    this.searchForm = this.fb.group({
      searchBox:['', Validators.required]
    })
    this.route.queryParams.subscribe(params=>{
      this.alertMessage = params['success'];
      setTimeout(()=>{
        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: { success: null },
          queryParamsHandling: 'merge',
          replaceUrl: true,
        });
        this.alertMessage = '';
      }, 3000);
    });
  }
  get f(){
    return this.searchForm.controls;
  }

 

  onSearch(){
    this.searchClick = true;
    if(this.searchForm.valid){
      this.adminService.get_users(this.searchForm.value).subscribe({
        next:(data)=>{this.users=data;},
        error:(err)=>{alert('getting error to search the data'); console.error(err);}
      });
    }
  }

  onReset():void{
    this.searchForm.reset();
    window.location.reload();
  }

  onEdit(id:number){
    this.router.navigate([`/user_form/${id}`]);
  };

  onDelete(id:number){
    if(confirm("Are you sure ?")){
      this.adminService.deleteUser(id).subscribe({
         next:()=>{
          alert("User deleted successfully!");
          location.reload();
         },
         error:(err)=>{
          console.error(err);
          alert("Failed to delete user");
         } 
      });
    }
  }
}
