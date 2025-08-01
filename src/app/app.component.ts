import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/layout/navbar/navbar.component';
import { SidebarComponent } from './shared/layout/sidebar/sidebar.component';
import { SidebarService } from './shared/layout/services/sidebar.service';
import { Subscription } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,NavbarComponent, SidebarComponent, FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'employee-management';
  private sub!:Subscription;
  isCollapsed = false;
  showLayout = true;

  constructor(private sideServ:SidebarService, private router:Router){
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd )
    ).subscribe((event:NavigationEnd) => {
      this.showLayout = !event.urlAfterRedirects.includes('/login');
    })
  }
  ngOnInit(){
    this.sub = this.sideServ.collapsedState$.subscribe(
      (collapsed) => {
        this.isCollapsed = collapsed;
      }
    )
  }

}
