import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exterior',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './exterior.html',
  styleUrl: './exterior.scss'
})
export class ExteriorComponent {
  features = [
    { icon: 'bi-lightbulb', title: 'Faros LED IQ.Light', desc: 'Máxima visibilidad con diseño inteligente.' },
    { icon: 'bi-vinyl', title: 'Rines 18"', desc: 'Presencia deportiva en cada kilómetro.' },
    { icon: 'bi-sun', title: 'Techo Corredizo', desc: 'Panorámica total al cielo.' },
    { icon: 'bi-eye', title: 'Cámara de Visión', desc: 'Seguridad periférica avanzada.' }
  ];
}
