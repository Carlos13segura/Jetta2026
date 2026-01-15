import { Component, HostListener } from '@angular/core';
import { LottieComponent, AnimationOptions } from 'ngx-lottie';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [LottieComponent, CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent {
  options: AnimationOptions = {
    path: 'https://assets9.lottiefiles.com/packages/lf20_wys2kxms.json',
  };

  mouseX = 0;
  mouseY = 0;

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    this.mouseX = (event.clientX / window.innerWidth - 0.5) * 20;
    this.mouseY = (event.clientY / window.innerHeight - 0.5) * 20;
  }

  get transformStyle() {
    return {
      'transform': `translate3d(${this.mouseX}px, ${this.mouseY}px, 0)`
    };
  }

  get reverseTransformStyle() {
    return {
      'transform': `translate3d(${-this.mouseX * 1.5}px, ${-this.mouseY * 1.5}px, 0)`
    };
  }

  scrollToMain() {
    const element = document.getElementById('specs');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
