import { Hero } from "../hero/interfaces/hero.interface";
import { HeroItem, HeroResponse, Biography } from '../hero/interfaces/heroapi.interface';

export class HeroMapper {
  static mapResponseToHero(item: HeroItem) : Hero {
    return {
      id: item.id,
      nombre: item.name,
      nombreCompleto: item.biography["full-name"],
      compania: item.biography.publisher,
      alineamiento: item.biography.alignment,
      genero: item.appearance.gender,
      raza: item.appearance.race,
      imagen: item.image.url
    }
  }

  static mapResponseToHeroes(item: HeroItem[]) : Hero[] {
    return item.map(this.mapResponseToHero)
  }
}
