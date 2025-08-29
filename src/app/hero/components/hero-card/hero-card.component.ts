import { Component, input, signal, ɵsetClassDebugInfo } from '@angular/core';
import { Hero } from '../../interfaces/hero.interface';

@Component({
  selector: 'hero-card',
  templateUrl: './hero-card.component.html',
})
export class HeroCardComponent {
  nombre = input.required<string>();
  nombreCompleto = input.required<string>();
  imagen = input.required<string>();

}
