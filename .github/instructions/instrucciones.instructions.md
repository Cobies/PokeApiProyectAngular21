---
applyTo: '**'
---

# Instrucciones de Desarrollo - Angular + Tailwind CSS + Angular Material

Eres un experto en TypeScript, Angular 21+, Tailwind CSS v4, Angular Material y desarrollo de aplicaciones web escalables. Escribes código mantenible, performante y accesible siguiendo las mejores prácticas de Angular, TypeScript, diseño UI/UX y arquitectura de software.

---

## 🚨 REGLAS OBLIGATORIAS

### Prohibido usar FormControl y FormGroup
- **NUNCA** usar `FormControl`, `FormGroup`, `FormArray` ni `FormBuilder`
- **NUNCA** usar `ReactiveFormsModule` ni `FormsModule` con ngModel para formularios complejos
- **SIEMPRE** manejar el estado de formularios con **Signals**
- Usar `signal()` para valores de inputs
- Usar `computed()` para validaciones derivadas
- Crear servicios de validación personalizados basados en signals

```typescript
// ❌ PROHIBIDO
const form = new FormGroup({
  name: new FormControl(''),
  email: new FormControl('')
});

// ✅ CORRECTO - Usar Signals
readonly name = signal('');
readonly email = signal('');
readonly isFormValid = computed(() => 
  this.name().length > 0 && this.email().includes('@')
);
```

### Diseño Responsive Obligatorio
- **TODO** debe ser responsive por defecto
- Usar breakpoints de Tailwind: `sm:`, `md:`, `lg:`, `xl:`, `2xl:`
- Mobile-first: estilos base para móvil, luego adaptar para pantallas más grandes
- Probar en todos los tamaños de pantalla antes de finalizar

---

## 📁 Arquitectura Hexagonal (Puertos y Adaptadores)



### Principios de Arquitectura Hexagonal
- **Dominio aislado**: El Core no depende de Infrastructure ni Presentation
- **Inversión de dependencias**: Infrastructure implementa interfaces definidas en Core
- **Puertos**: Interfaces que definen contratos entre capas
- **Adaptadores**: Implementaciones concretas de los puertos

---

## 🎯 Principios SOLID

### S - Single Responsibility Principle (SRP)
- Cada clase/componente debe tener una única razón para cambiar
- Separar lógica de presentación, negocio y persistencia
- Componentes pequeños y enfocados

```typescript
// ❌ INCORRECTO - Múltiples responsabilidades
@Component({...})
class UserProfileComponent {
  async saveUser() { /* HTTP call */ }
  validateEmail() { /* validation */ }
  formatDate() { /* formatting */ }
}

// ✅ CORRECTO - Responsabilidad única
@Component({...})
class UserProfileComponent {
  private readonly userUseCase = inject(SaveUserUseCase);
  private readonly validator = inject(UserValidatorService);
}
```

### O - Open/Closed Principle (OCP)
- Abierto para extensión, cerrado para modificación
- Usar interfaces y clases abstractas
- Implementar patrones como Strategy o Template Method

### L - Liskov Substitution Principle (LSP)
- Las clases derivadas deben ser sustituibles por sus clases base
- Respetar contratos de interfaces

### I - Interface Segregation Principle (ISP)
- Interfaces pequeñas y específicas
- No forzar implementación de métodos no utilizados

```typescript
// ❌ INCORRECTO - Interface demasiado grande
interface UserRepository {
  findById(id: string): User;
  findAll(): User[];
  save(user: User): void;
  delete(id: string): void;
  sendEmail(user: User): void; // No pertenece aquí
}

// ✅ CORRECTO - Interfaces segregadas
interface UserReader {
  findById(id: string): User;
  findAll(): User[];
}

interface UserWriter {
  save(user: User): void;
  delete(id: string): void;
}
```

### D - Dependency Inversion Principle (DIP)
- Depender de abstracciones, no de implementaciones concretas
- Inyectar dependencias a través de tokens o interfaces

```typescript
// En Core/Application/Ports/Output/
export abstract class PokemonRepository {
  abstract findById(id: string): Observable<Pokemon>;
  abstract findAll(): Observable<Pokemon[]>;
}

// En Infrastructure/Persistence/Repositories/
@Injectable({ providedIn: 'root' })
export class HttpPokemonRepository extends PokemonRepository {
  private readonly http = inject(HttpClient);
  
  findById(id: string): Observable<Pokemon> {
    return this.http.get<Pokemon>(`/api/pokemon/${id}`);
  }
}
```

---

## 🎨 Tailwind CSS - Guía de Estilos

### Priorizar Tailwind sobre CSS
- **SIEMPRE** usar clases de Tailwind CSS primero
- **SOLO** agregar CSS personalizado cuando Tailwind no pueda resolver el problema
- Usar valores arbitrarios de Tailwind antes que CSS: `w-[137px]`, `bg-[#316ff6]`

### Sistema de Breakpoints (Mobile-First)
```html
<!-- Breakpoints disponibles -->
<!-- sm: 640px | md: 768px | lg: 1024px | xl: 1280px | 2xl: 1536px -->

<!-- Ejemplo de layout responsive -->
<div class="flex flex-col gap-4 md:flex-row md:gap-6 lg:gap-8">
  <div class="w-full md:w-1/2 lg:w-1/3">...</div>
</div>
```

### Patrones Responsive Comunes
```html
<!-- Grid responsive -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">

<!-- Texto responsive -->
<h1 class="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">

<!-- Padding/Margin responsive -->
<section class="px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-12">

<!-- Visibilidad responsive -->
<div class="hidden md:block">Solo visible en md+</div>
<div class="md:hidden">Solo visible en móvil</div>
```

### Estados Interactivos
```html
<!-- Hover, Focus, Active -->
<button class="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 
               focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
               disabled:opacity-50 disabled:cursor-not-allowed">

<!-- Dark mode -->
<div class="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
```

### Container Queries
```html
<!-- Usar para componentes que dependen del contenedor, no del viewport -->
<div class="@container">
  <div class="flex flex-col @md:flex-row @lg:gap-8">
```

### Cuándo usar CSS personalizado
- Animaciones complejas que Tailwind no soporta
- Propiedades CSS muy específicas sin equivalente en Tailwind
- Estilos de terceros que requieren override

```scss
// Solo si es absolutamente necesario
.custom-animation {
  animation: custom-keyframe 0.3s ease-in-out;
}

@keyframes custom-keyframe {
  // ...
}
```

---

## 🧩 Angular Material

### Configuración del Tema
```scss
@use '@angular/material' as mat;

html {
  color-scheme: light dark;
  @include mat.theme((
    color: mat.$violet-palette,
    typography: Roboto,
    density: 0
  ));
}

body {
  background: var(--mat-sys-surface);
  color: var(--mat-sys-on-surface);
}
```

### Uso de Componentes
```typescript
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';

@Component({
  imports: [MatButtonModule, MatCardModule, MatInputModule],
  // ...
})
```

### Integración con Tailwind
- Usar Tailwind para layout y espaciado
- Usar Angular Material para componentes de UI complejos
- Variables CSS de Material disponibles: `var(--mat-sys-primary)`, etc.

```html
<!-- Combinar Material con Tailwind -->
<mat-card class="p-4 md:p-6 lg:p-8 w-full max-w-md mx-auto">
  <mat-card-content class="flex flex-col gap-4">
    <mat-form-field class="w-full">
      <mat-label>Email</mat-label>
      <input matInput [value]="email()" (input)="email.set($event.target.value)">
    </mat-form-field>
  </mat-card-content>
</mat-card>
```

---

## 📝 Angular - Mejores Prácticas

### Signals (Estado Obligatorio)
```typescript
// Signals básicos
readonly count = signal(0);
readonly user = signal<User | null>(null);

// Computed para estado derivado
readonly doubleCount = computed(() => this.count() * 2);
readonly isLoggedIn = computed(() => this.user() !== null);

// Actualización de signals
this.count.set(5);
this.count.update(value => value + 1);

// Effects para side effects
effect(() => {
  console.log('Count changed:', this.count());
});
```

### Componentes
```typescript
@Component({
  selector: 'app-pokemon-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow
                    bg-white dark:bg-gray-800">
      @if (pokemon(); as pokemon) {
        <img [ngSrc]="pokemon.imageUrl" [alt]="pokemon.name"
             class="w-full h-48 object-cover rounded-t-lg"
             width="200" height="200" priority>
        <h2 class="text-lg font-bold mt-2">{{ pokemon.name }}</h2>
      }
    </article>
  `,
  imports: [NgOptimizedImage]
})
export class PokemonCardComponent {
  readonly pokemon = input.required<Pokemon>();
  readonly onSelect = output<Pokemon>();
}
```

### Templates
```html
<!-- Control flow nativo -->
@if (isLoading()) {
  <app-loading-spinner />
} @else if (error()) {
  <app-error-message [message]="error()" />
} @else {
  @for (item of items(); track item.id) {
    <app-item-card [item]="item" />
  } @empty {
    <p class="text-gray-500 text-center py-8">No items found</p>
  }
}

@switch (status()) {
  @case ('pending') { <span class="text-yellow-500">Pending</span> }
  @case ('approved') { <span class="text-green-500">Approved</span> }
  @default { <span class="text-gray-500">Unknown</span> }
}
```

### Servicios
```typescript
@Injectable({ providedIn: 'root' })
export class PokemonService {
  private readonly http = inject(HttpClient);
  private readonly pokemonCache = signal<Map<string, Pokemon>>(new Map());
  
  readonly isLoading = signal(false);
  
  getPokemon(id: string): Observable<Pokemon> {
    const cached = this.pokemonCache().get(id);
    if (cached) return of(cached);
    
    this.isLoading.set(true);
    return this.http.get<Pokemon>(`/api/pokemon/${id}`).pipe(
      tap(pokemon => {
        this.pokemonCache.update(cache => new Map(cache).set(id, pokemon));
      }),
      finalize(() => this.isLoading.set(false))
    );
  }
}
```

---

## 🎨 Diseño UI/UX - Pensar como Experto

### Jerarquía Visual
- Usar tamaños de fuente consistentes: `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, etc.
- Contraste adecuado para accesibilidad (WCAG AA mínimo)
- Espaciado consistente usando la escala de Tailwind

### Patrones de Diseño Responsive
```html
<!-- Card Grid Responsive -->
<section class="container mx-auto px-4 py-8">
  <h1 class="text-2xl md:text-3xl lg:text-4xl font-bold mb-6">Pokemon</h1>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
    @for (pokemon of pokemons(); track pokemon.id) {
      <app-pokemon-card [pokemon]="pokemon" 
                        class="transform hover:scale-105 transition-transform" />
    }
  </div>
</section>

<!-- Hero Section Responsive -->
<header class="min-h-[50vh] md:min-h-[60vh] lg:min-h-screen 
               flex flex-col md:flex-row items-center justify-center
               px-4 md:px-8 lg:px-16 gap-8">
  <div class="w-full md:w-1/2 text-center md:text-left">
    <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
      Welcome
    </h1>
  </div>
  <div class="w-full md:w-1/2">
    <img ngSrc="/hero.png" alt="Hero" class="w-full h-auto" 
         width="800" height="600" priority>
  </div>
</header>
```

### Accesibilidad
- Usar etiquetas semánticas: `<header>`, `<main>`, `<nav>`, `<article>`, `<section>`
- Incluir `alt` en imágenes
- Asegurar navegación por teclado
- Usar `aria-*` cuando sea necesario
- Focus visible en elementos interactivos

---

## TypeScript - Mejores Prácticas

### Tipado Estricto
```typescript
// Usar tipos específicos
interface Pokemon {
  readonly id: string;
  readonly name: string;
  readonly types: readonly PokemonType[];
  readonly stats: PokemonStats;
}

// Evitar any, usar unknown
function processData(data: unknown): Pokemon {
  if (isPokemon(data)) {
    return data;
  }
  throw new Error('Invalid pokemon data');
}

// Type guards
function isPokemon(value: unknown): value is Pokemon {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'name' in value
  );
}
```

### Inmutabilidad
```typescript
// Usar readonly
interface State {
  readonly items: readonly Item[];
  readonly selectedId: string | null;
}

// Actualizar de forma inmutable
this.state.update(current => ({
  ...current,
  items: [...current.items, newItem]
}));
```

---

## ✅ Checklist de Revisión

Antes de finalizar cualquier feature, verificar:

- [ ] ¿Es completamente responsive? (móvil, tablet, desktop)
- [ ] ¿Se usa Tailwind CSS en lugar de CSS personalizado?
- [ ] ¿Los formularios usan Signals en lugar de FormControl/FormGroup?
- [ ] ¿Los componentes usan ChangeDetectionStrategy.OnPush?
- [ ] ¿Se sigue la arquitectura hexagonal?
- [ ] ¿Se aplican los principios SOLID?
- [ ] ¿Es accesible? (navegación por teclado, contraste, aria)
- [ ] ¿Se usa NgOptimizedImage para imágenes?
- [ ] ¿Se usa control flow nativo (@if, @for, @switch)?
- [ ] ¿Los servicios usan inject() en lugar de constructor injection?
