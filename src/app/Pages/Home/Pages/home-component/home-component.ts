import { ChangeDetectionStrategy, Component, signal, computed, inject, ElementRef, viewChildren, afterNextRender } from '@angular/core';
import { Router } from '@angular/router';
import { gsap } from 'gsap';

interface FloatingPokemon {
  id: number;
  name: string;
  sprite: string;
}

@Component({
  selector: 'app-home-component',
  imports: [],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  private readonly router = inject(Router);

  readonly pokemonCards = viewChildren<ElementRef>('pokemonCard');

  // Pokémon populares para mostrar en la animación
  readonly featuredPokemon = signal<FloatingPokemon[]>([
    { id: 25, name: 'Pikachu', sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png' },
    { id: 6, name: 'Charizard', sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png' },
    { id: 150, name: 'Mewtwo', sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png' },
    { id: 94, name: 'Gengar', sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png' },
    { id: 143, name: 'Snorlax', sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png' },
    { id: 9, name: 'Blastoise', sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png' },
    { id: 3, name: 'Venusaur', sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png' },
    { id: 149, name: 'Dragonite', sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/149.png' },
  ]);

  readonly pokeApiLogo = signal('https://raw.githubusercontent.com/PokeAPI/media/master/logo/pokeapi_256.png');

  readonly isAnimating = signal(true);

  constructor() {
    afterNextRender(() => {
      this.initAnimations();
    });
  }

  private initAnimations(): void {
    // Animación del logo
    gsap.from('.hero-logo', {
      duration: 1.2,
      y: -100,
      opacity: 0,
      ease: 'elastic.out(1, 0.5)',
    });

    // Animación del título
    gsap.from('.hero-title', {
      duration: 0.8,
      y: 50,
      opacity: 0,
      delay: 0.3,
      ease: 'power3.out',
    });

    // Animación de la descripción
    gsap.from('.hero-description', {
      duration: 0.8,
      y: 30,
      opacity: 0,
      delay: 0.5,
      ease: 'power3.out',
    });

    // Animación del botón
    gsap.from('.hero-button', {
      duration: 0.6,
      scale: 0,
      opacity: 0,
      delay: 0.7,
      ease: 'back.out(1.7)',
    });

    // Animación de los Pokémon flotantes
    gsap.from('.floating-pokemon', {
      duration: 1,
      scale: 0,
      opacity: 0,
      stagger: 0.1,
      delay: 0.4,
      ease: 'back.out(1.7)',
    });

    // Animación continua de flotación para cada Pokémon
    document.querySelectorAll('.floating-pokemon').forEach((el, index) => {
      gsap.to(el, {
        y: 'random(-20, 20)',
        x: 'random(-10, 10)',
        rotation: 'random(-5, 5)',
        duration: 'random(2, 4)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: index * 0.2,
      });
    });

    // Animación de las partículas/estrellas
    gsap.from('.particle', {
      duration: 0.5,
      scale: 0,
      opacity: 0,
      stagger: 0.05,
      delay: 0.8,
      ease: 'power2.out',
    });

    this.isAnimating.set(false);
  }

  navigateToPokedex(): void {
    gsap.to('.hero-content', {
      duration: 0.5,
      y: -50,
      opacity: 0,
      ease: 'power2.in',
      onComplete: () => {
        this.router.navigate(['/pokemones']);
      }
    });
  }

  getPositionClass(index: number): string {
    const positions = [
      'top-[5%] left-[5%]',
      'top-[10%] right-[10%]',
      'top-[40%] left-[2%]',
      'top-[35%] right-[5%]',
      'bottom-[30%] left-[8%]',
      'bottom-[25%] right-[3%]',
      'bottom-[5%] left-[15%]',
      'bottom-[10%] right-[15%]',
    ];
    return positions[index % positions.length];
  }
}

