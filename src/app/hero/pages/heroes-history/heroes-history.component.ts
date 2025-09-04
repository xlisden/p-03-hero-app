import { Component, computed, inject } from '@angular/core';
import { toSignal } from "@angular/core/rxjs-interop";
import { HeroService } from '../../services/heroapi.service';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { HeroCardComponent } from "../../components/hero-card/hero-card.component";

@Component({
  selector: 'hero-history',
  templateUrl: './heroes-history.component.html',
  imports: [HeroCardComponent],
})
export default class HeroesHistoryComponent {
  private heroService = inject(HeroService);

  heroesHistory = this.heroService.searchHistoryKeys;

  hero = toSignal(inject(ActivatedRoute).params
    .pipe(
      map(params => params['query'])
  ));

  herosByKey = computed(() => {
    const heroName = this.hero();
    if (!heroName) {
      return [];
    }
    return this.heroService.getHistoryHeroes(heroName.toLowerCase());
  });
}
