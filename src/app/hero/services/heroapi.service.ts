import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { environment } from '../../environments/environment.development';
import type { HeroResponse } from '../interfaces/heroapi.interface';
import { HeroMapper } from '../../mappers/hero.mapper';
import { Hero } from '../interfaces/hero.interface';

@Injectable({ providedIn: 'root' })
export class HeroService {
  private http = inject(HttpClient);

  constructor() {
    console.log(`HeroService`);
  }

  searchHeroes(heroe: string): Observable<Hero[]> {
    return this.http.get<HeroResponse>(`${environment.heroApiUrl}/${environment.heroApikey}/search/${heroe}`)
      .pipe(
        map(({ results }) => results),
        map((items) => HeroMapper.mapResponseToHeroes(items)),
        catchError(error => {
          return of([]);
        })
      );
  }
}
