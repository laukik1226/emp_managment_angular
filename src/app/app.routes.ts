import { Routes } from '@angular/router';
import { authRoutes } from './auth/auth.routes';
import { DashboardComponent } from './shared/dashboard/dashboard.component';
import { authGuard } from './auth/auth.guard';
import { EmployeeListComponent } from './employee/components/employee_list/employee-list.component';
import { EmployeeAddComponent } from './employee/components/employee_add/employee-add.component';
import { DepartmentComponent } from './system_settings/components/department/department/department.component';
import { UsersComponent } from './admin/components/user_master/users/users.component';
import { UserFormComponent } from './admin/components/user_master/user-form/user-form.component';

export const routes: Routes = [
    {path:'', redirectTo:'login', pathMatch:'full'},
    {path:'dashboard', component:DashboardComponent, pathMatch:'full', canActivate:[authGuard]},
    {path:'employees', component:EmployeeListComponent, pathMatch:'full', canActivate:[authGuard]},
    {path:'addEmployee', component:EmployeeAddComponent, pathMatch:'full', canActivate:[authGuard]},
    {path:'employee/edit/:id', loadComponent :()=> import('./employee/components/employee_edit/employee-edit.component').then(m=>m.EmployeeEditComponent), canActivate:[authGuard]},
    {path:'department', component:DepartmentComponent, pathMatch:'full', canActivate:[authGuard]},
    {path:'users', component:UsersComponent, pathMatch:'full', canActivate:[authGuard]},
    {path:'user_form', component:UserFormComponent, pathMatch:'full', canActivate:[authGuard]},
    {path:'user_form/:id', component:UserFormComponent, pathMatch:'full', canActivate:[authGuard]},
    ...authRoutes  //  This line includes all auth-related routes
];
