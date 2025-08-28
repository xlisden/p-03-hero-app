import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment.development';
import type { HeroResponse } from '../interfaces/heroapi.interface';

@Injectable({ providedIn: 'root' })
export class HeroService {
  private http = inject(HttpClient);

  constructor() {
    console.log(`HeroService`);
  }

  searchHeroes(heroe: string): Observable<HeroResponse> {
    return this.http.get<HeroResponse>(`/api/${environment.heroApikey}/search/${heroe}`)
    // return this.http.get<HeroResponse>(`${environment.heroApiUrl}/${environment.heroApikey}/search/${heroe}`)
      .pipe(
        tap(respuesta => console.log({ tap: respuesta }))
      );
  }
}
