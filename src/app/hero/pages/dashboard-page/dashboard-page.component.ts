import { Component } from '@angular/core';
import { SideMenuComponent } from "../../components/side-menu/side-menu.component";
import { SearchPageComponent } from "../search-page/search-page.component";

@Component({
  selector: 'hero-dashboard-page',
  imports: [SideMenuComponent, SearchPageComponent],
  templateUrl: './dashboard-page.component.html',
})
export default class DashboardPageComponent { }
