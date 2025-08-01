import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SidebarService {
  // true = collapsed, false = open
  public collapsed$ = new BehaviorSubject<boolean>(false);

  collapsedState$ = this.collapsed$.asObservable();

  toggle() {
    this.collapsed$.next(!this.collapsed$.value);
  }

  setCollapsed(value: boolean) {
    this.collapsed$.next(value);
  }
}
