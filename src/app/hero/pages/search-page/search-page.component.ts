import { Component, inject, signal } from '@angular/core';
import { HeroCardComponent } from "../../components/hero-card/hero-card.component";
import { HeroService } from '../../services/heroapi.service';
import { Hero } from '../../interfaces/hero.interface';

@Component({
  selector: 'hero-search-page',
  imports: [HeroCardComponent],
  templateUrl: './search-page.component.html',
})
export default class SearchPageComponent {
  heroService = inject(HeroService);
  heroes = signal<Hero[]>([]);
  heroquery = '';

  onSearch(nombre: string) {
    this.heroquery = nombre;
    this.heroService.searchHeroes(nombre).subscribe(
      (respuesta) => {
        this.heroes.set(respuesta);
      }
    );
    (document.getElementById("float_search") as HTMLInputElement).value = "";
  }
}
