import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { SidebarService } from '../services/sidebar.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  constructor(private router:Router , private sideService:SidebarService){}
  isCollapsed: boolean = false;

  logout(){
    localStorage.removeItem('token');
    alert('User logout successfully !');
    this.router.navigate(['/login']);
  }

  toggleSidebar(){
    this.sideService.toggle();
    const currState = this.sideService.collapsed$.getValue();
    this.isCollapsed  = currState;
  }
}
