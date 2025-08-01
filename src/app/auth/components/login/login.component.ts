import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule , Validators, FormBuilder, FormGroup} from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { routes } from '../../../app.routes';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMsg:string = "";

  constructor(private fb:FormBuilder, private authService:AuthService, private router: Router){
    this.loginForm = this.fb.group(
      {
        email:['',[Validators.required, Validators.email]],
        password:['',[Validators.required, Validators.minLength(6)]]
      }
    )
  };

  onSubmit(){
    if(this.loginForm.invalid) return;

    this.authService.login(this.loginForm.value).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.access_token);
        this.router.navigate(['dashboard']);
      },
      error: (err) => {
        this.errorMsg = err?.error?.message || 'Login failed';
        console.log(this.errorMsg);
      }
    })
  };


  get f(){
    return this.loginForm.controls;
  }

}
