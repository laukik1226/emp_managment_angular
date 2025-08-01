import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AdminService } from '../../../services/admin.service';
import { read } from '@popperjs/core';


@Component({
  selector: 'app-user-form',
  imports: [RouterModule, ReactiveFormsModule, CommonModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss'
})
export class UserFormComponent {
  userForm!:FormGroup;
  userId: string|null=null;
  selectedImg :File|null = null;
  isEditMode: boolean = false;
  imgPrivew:string|ArrayBuffer|null = null;
  imgPath = 'http://localhost:8000/storage/profile_images/';
  serverErrors: { [key: string]: string[] } = {};

  constructor(private router:Router, private fb:FormBuilder, private adminService:AdminService, private route:ActivatedRoute){}

  ngOnInit():void{
    this.userId = this.route.snapshot.paramMap.get('id');
    if(this.userId){
      this.loadUserData(this.userId);
      this.isEditMode = true;
    }
    this.userForm = this.fb.group({
      name:['', Validators.required],
      user_name:['', Validators.required],
      password:[''],
      email:['', [Validators.required, Validators.email]],
      designation:['', Validators.required],
      user_role:['', Validators.required],
      doj:['', Validators.required],
      empImg:['']
    });

    if(!this.isEditMode){
      this.userForm.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
    }else{
      this.userForm.get('passwprd')?.clearValidators();
    }
  }

  get f(){
    return this.userForm.controls;
  }

  loadUserData(userId:string){
    this.adminService.getUserById(parseInt(userId)).subscribe(data=>{
      this.userForm.patchValue({
        name:data.name,
        user_name:data.user_name,
        email:data.email,
        designation:data.designation,
        user_role:data.user_role,
        doj:data.doj,
      });

      this.imgPrivew = this.imgPath + data.empImg;
    });
  };

  onChange(event: any){
    if(event.target.files.length>0){
      this.selectedImg = event.target.files[0];
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = e => this.imgPrivew=reader.result;
      reader.readAsDataURL(file);
    }
  }

  onSubmit(){
    if(this.userForm.valid){
      const formData = {
        ...this.userForm.value,
        empImg:this.selectedImg
      }
      if(this.userId == null){
        this.adminService.register(formData).subscribe({
          next:(resp)=>{
            alert('User Created Successfully!');
            this.router.navigate(['/users'],{
              queryParams:{success:"User created successfully!"}
            });

          },
          error:(err)=>{
            alert(err.error.message);
            console.log(err.error.errors);
            this.serverErrors = err.error.errors;
          }
        });
      }else{
        const formdata = {
          ...this.userForm.value,
          empImg:this.selectedImg,
          id:this.userId
        }
        this.adminService.updateUser(formdata).subscribe({
          next:(resp)=>{
            this.router.navigate(['users'], {
              queryParams: { success: 'User updated successfully!'}
            });
          },
          error:(err)=>{
            console.log(err);
          }
        })
      };
    }else{
      console.error("Form is not valid - check the form valus");
    }
  };

  onCancel(){
    // this.userForm.reset();
    this.router.navigate(['/users']);
  }
}
