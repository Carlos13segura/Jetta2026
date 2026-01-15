import { Component } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { SpecsComponent } from '../specs/specs.component';
import { InteriorComponent } from '../interior/interior.component';
import { ExteriorComponent } from '../exterior/exterior.component';
import { SecurityComponent } from '../security/security.component';
import { ModelsCarouselComponent } from '../models-carousel/models-carousel.component';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    HeroComponent,
    SpecsComponent,
    InteriorComponent,
    ExteriorComponent,
    SecurityComponent,
    ModelsCarouselComponent,
    ScrollRevealDirective
  ],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
})
export class LandingComponent { }
