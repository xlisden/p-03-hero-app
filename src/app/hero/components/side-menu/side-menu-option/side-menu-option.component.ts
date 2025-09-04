import { NgClass } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { HeroService } from '../../../services/heroapi.service';

interface MenuOption {
  nombre: string,
  icono: string,
  ruta: string,
}

@Component({
  selector: 'hero-side-menu-option',
  imports: [RouterLink, RouterLinkActive, NgClass],
  templateUrl: './side-menu-option.component.html',
})
export class SideMenuOptionComponent {
  private heroService = inject(HeroService);

  menuOptions: MenuOption[] = [
    {
      nombre: 'Buscar',
      icono: 'fa-solid fa-magnifying-glass',
      ruta: '/heroapp/buscar',
    }
  ]

  heroesHistory = this.heroService.searchHistoryKeys;

}
