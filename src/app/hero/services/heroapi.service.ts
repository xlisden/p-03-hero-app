import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { environment } from '../../environments/environment.development';
import type { HeroResponse } from '../interfaces/heroapi.interface';
import { HeroMapper } from '../../mappers/hero.mapper';
import { Hero } from '../interfaces/hero.interface';

const HERO_KEYS =  'heroeslist';

const loadFromLocalStorage = () => {
  const heroesFromLocalStorage = localStorage.getItem(HERO_KEYS) ?? '{}';
  const heroes = JSON.parse(heroesFromLocalStorage);
  console.log(heroes);
  return heroes;
}

@Injectable({ providedIn: 'root' })
export class HeroService {
  private http = inject(HttpClient);

  searchHistory = signal<Record<string, Hero[]>>(loadFromLocalStorage());
  searchHistoryKeys = computed(() => Object.keys(this.searchHistory()));

  constructor() {
    console.log(`HeroService`);
  }

  saveHeroesToLocalStorage = effect(() => {
    const history = JSON.stringify(this.searchHistory());
    localStorage.setItem(HERO_KEYS, history);
  })

  searchHeroes(heroe: string): Observable<Hero[]> {
    return this.http.get<HeroResponse>(`${environment.heroApiUrl}/${environment.heroApikey}/search/${heroe}`)
      .pipe(
        map(({ results }) => results),
        map((items) => HeroMapper.mapResponseToHeroes(items)),

        tap(items => console.log(`items de tap => ${items}`)),
        tap(items => {
          this.searchHistory.update(history => ({
            ...history, // tal cual estaba la historia
            [heroe.toLowerCase()]: items,
          }))
        }),

        catchError(error => {
          return of([]);
        })
      );
  }

  getHistoryHeroes(heroe: string){
    return this.searchHistory()[heroe] ?? [];
  }
}
