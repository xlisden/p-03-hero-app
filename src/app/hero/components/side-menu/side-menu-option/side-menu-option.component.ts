import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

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
  menuOptions: MenuOption[] = [
    {
      nombre: 'Buscar',
      icono: 'fa-solid fa-magnifying-glass',
      ruta: '/buscar',
    },
    {
      nombre: 'historial',
      icono: 'fa-solid fa-clock-rotate-left',
      ruta: 'wewe',
    }
  ]
}
