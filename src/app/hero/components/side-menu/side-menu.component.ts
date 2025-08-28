import { Component } from '@angular/core';
import { SideMenuOptionComponent } from "./side-menu-option/side-menu-option.component";

@Component({
  selector: 'hero-side-menu',
  imports: [SideMenuOptionComponent],
  templateUrl: './side-menu.component.html',
})
export class SideMenuComponent { }
