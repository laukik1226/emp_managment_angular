import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarService } from '../services/sidebar.service';
import { Subscription } from 'rxjs';
import { ColdObservable } from 'rxjs/internal/testing/ColdObservable';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent implements OnInit, OnDestroy {
  isCollapsed = true;
  hoveredMenu : string | null = null;
  private sub!: Subscription;
  expandedMenu: string | null = null;
  
  constructor(private sideService:SidebarService){}
  ngOnInit(){
    this.sub = this.sideService.collapsedState$.subscribe(
      (collapased) => {
        this.isCollapsed = collapased;  
        this.hoveredMenu = null;
      }
    );
  }
  ngOnDestroy(){
    this.sub.unsubscribe();
  }
  toggleSidebar(){
    this.isCollapsed = !this.isCollapsed;
    this.hoveredMenu = null;
  }
  onMenuMouseEnter(menuId:string){
      this.hoveredMenu = menuId;

  };
  onMenuMouseLeave(){
    this.hoveredMenu = null;
  }
}
