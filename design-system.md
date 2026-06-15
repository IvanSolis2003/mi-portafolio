# Design System — Iván Solís

Aplica este sistema de diseño a cualquier proyecto web que desarrolles.
Cubre forma, estructura y comportamiento de los componentes. **No impone colores** — respeta y preserva siempre la paleta definida en cada proyecto. Nunca cambiar, reemplazar ni "mejorar" los colores existentes.

Cuando veas `[COLOR]` en el código, reemplaza con el color correspondiente del proyecto actual.

---

## Principios generales

- **Botones**: siempre cuadrados, transparentes, con borde y sombra offset. Nunca relleno sólido ni border-radius.
- **Cards**: borde izquierdo de color como identificador visual de categoría. Sin todas las cards iguales.
- **Tags / badges**: cuadrados, solo borde, sin fondo.
- **Sombras**: únicamente offset (`2px 2px 0px`). Nunca sombras difusas (`shadow-lg`, `box-shadow: blur`).
- **Hover en botones**: aumentar offset de sombra en 1px + aplicar brillo/glow del color del botón con `drop-shadow`. Nunca cambiar el color de fondo.
- **Colores**: leer la paleta del proyecto antes de tocar cualquier componente. Todos los colores originales se preservan intactos — este sistema solo cambia forma y comportamiento.

---

## 1. Botones

### Variantes por tamaño

```tsx
// Pequeño — dentro de cards
<button className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-transparent border border-[COLOR] text-[COLOR] rounded-none shadow-[2px_2px_0px_[COLOR]] hover:shadow-[3px_3px_0px_[COLOR]] hover:drop-shadow-[0_0_6px_[COLOR]] active:shadow-[1px_1px_0px_[COLOR]] active:translate-x-px active:translate-y-px transition-all duration-200">
  Label <ArrowRight size={12} />
</button>

// Mediano — uso general
<button className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-transparent border border-[COLOR] text-[COLOR] rounded-none shadow-[2px_2px_0px_[COLOR]] hover:shadow-[3px_3px_0px_[COLOR]] hover:drop-shadow-[0_0_8px_[COLOR]] active:shadow-[1px_1px_0px_[COLOR]] active:translate-x-px active:translate-y-px transition-all duration-200">
  Label <ArrowRight size={14} />
</button>

// Grande — hero / CTA principal
<button className="inline-flex items-center gap-2 px-7 py-3.5 text-base font-medium bg-transparent border border-[COLOR] text-[COLOR] rounded-none shadow-[3px_3px_0px_[COLOR]] hover:shadow-[4px_4px_0px_[COLOR]] hover:drop-shadow-[0_0_12px_[COLOR]] active:shadow-[1px_1px_0px_[COLOR]] active:translate-x-px active:translate-y-px transition-all duration-200">
  Label <ArrowRight size={16} />
</button>
```

### CSS puro (proyectos sin Tailwind)

```css
.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 500;
  background: transparent;
  border: 1px solid var(--btn-color);
  color: var(--btn-color);
  border-radius: 0;
  cursor: pointer;
  transition: box-shadow 0.2s ease, filter 0.2s ease, transform 0.1s ease;
}

.btn-sm  { padding: 5px 12px;  font-size: 11px; box-shadow: 2px 2px 0px var(--btn-color); }
.btn-md  { padding: 8px 18px;  font-size: 13px; box-shadow: 2px 2px 0px var(--btn-color); }
.btn-lg  { padding: 12px 28px; font-size: 15px; box-shadow: 3px 3px 0px var(--btn-color); }

.btn:hover    { box-shadow: 3px 3px 0px var(--btn-color); filter: drop-shadow(0 0 8px var(--btn-color)); }
.btn-lg:hover { box-shadow: 4px 4px 0px var(--btn-color); filter: drop-shadow(0 0 12px var(--btn-color)); }
.btn:active   { box-shadow: 1px 1px 0px var(--btn-color); filter: none; transform: translate(1px, 1px); }
```

### Reglas de uso
- `background` siempre `transparent`
- `border-radius` siempre `0` (`rounded-none`)
- El color va en `border`, `color` (texto) y `box-shadow` — nunca en el fondo
- Hover: aumentar offset de sombra en 1px + agregar `drop-shadow(0 0 Npx COLOR)` para efecto de brillo/glow
- Active: reducir sombra a 1px + desplazar el elemento para simular que se presiona + remover glow
- Cada botón puede tener su propio color según el contexto — no hay un solo color de botón
- **El glow usa el mismo color del borde** — nunca un color externo al proyecto

---

## 2. Cards

### Card de categoría (con borde izquierdo de color)

Usar cuando hay múltiples cards que representan categorías distintas (servicios, características, planes). Cada card recibe un color diferente en el borde izquierdo como identificador visual.

```tsx
<div className="p-5 bg-[FONDO_CARD] border border-[BORDE_SUTIL] border-l-[3px] border-l-[COLOR_CATEGORIA] rounded-none rounded-r-xl transition-colors duration-200 hover:border-[BORDE_HOVER]">

  {/* Ícono con el color de la categoría */}
  <div className="text-[COLOR_CATEGORIA] mb-3">
    <IconComponent size={24} />
  </div>

  {/* Título */}
  <h3 className="text-sm font-semibold mb-2">Título</h3>

  {/* Descripción */}
  <p className="text-xs leading-relaxed opacity-60 mb-4">Descripción breve.</p>

  {/* Tags opcionales */}
  <div className="flex flex-wrap gap-1.5 mb-4">
    <span className="text-[10px] px-2.5 py-0.5 border border-current opacity-40 rounded-none">Tag</span>
  </div>

  {/* Botón cuadrado del color de la categoría */}
  <button className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-transparent border border-[COLOR_CATEGORIA] text-[COLOR_CATEGORIA] rounded-none shadow-[2px_2px_0px_[COLOR_CATEGORIA]] hover:shadow-[3px_3px_0px_[COLOR_CATEGORIA]] hover:drop-shadow-[0_0_6px_[COLOR_CATEGORIA]] active:shadow-[1px_1px_0px_[COLOR_CATEGORIA]] active:translate-x-px active:translate-y-px transition-all duration-200">
    Acción <ArrowRight size={12} />
  </button>
</div>
```

### Card genérica (sin categoría de color)

Para contenido sin diferenciación por categoría (testimonios, blog posts, features simples).

```tsx
<div className="p-5 bg-[FONDO_CARD] border border-[BORDE_SUTIL] rounded-xl transition-colors duration-200 hover:border-[BORDE_HOVER]">
  <h3 className="text-sm font-semibold mb-2">Título</h3>
  <p className="text-xs leading-relaxed opacity-60">Descripción.</p>
</div>
```

### CSS puro

```css
/* Card con color de categoría */
.card {
  padding: 1.25rem;
  border: 0.5px solid rgba(255,255,255,0.1);
  border-left: 3px solid var(--card-color);
  border-radius: 0 12px 12px 0;
  transition: border-color 0.2s ease;
}
.card:hover { border-color: rgba(255,255,255,0.25); border-left-color: var(--card-color); }
.card .card-icon { color: var(--card-color); font-size: 24px; margin-bottom: 12px; }
.card h3 { font-size: 13px; font-weight: 600; margin: 0 0 6px; }
.card p  { font-size: 12px; opacity: 0.6; line-height: 1.55; margin: 0 0 14px; }
```

---

## 3. Tags y Badges

```tsx
// Tag de tecnología / etiqueta
<span className="text-[10px] px-2.5 py-0.5 border border-current opacity-40 rounded-none">
  Next.js
</span>

// Badge de estado
<span className="inline-flex items-center gap-1.5 text-[10px] px-2.5 py-1 border border-[COLOR] text-[COLOR] rounded-none">
  <span className="w-1.5 h-1.5 rounded-full bg-[COLOR]" />
  Disponible
</span>
```

```css
.tag {
  display: inline-block;
  font-size: 10px;
  padding: 2px 10px;
  border: 0.5px solid currentColor;
  border-radius: 0;
  opacity: 0.45;
}
```

---

## 4. Inputs y Formularios

Los inputs mantienen `border-radius: 0` para ser consistentes con el resto del sistema.

```tsx
// Input de texto
<input className="w-full px-4 py-2.5 text-sm bg-transparent border border-[BORDE] rounded-none focus:outline-none focus:border-[COLOR_FOCUS] transition-colors duration-150 placeholder:opacity-30" />

// Textarea
<textarea className="w-full px-4 py-3 text-sm bg-transparent border border-[BORDE] rounded-none focus:outline-none focus:border-[COLOR_FOCUS] transition-colors duration-150 placeholder:opacity-30 resize-none" />

// Select
<select className="w-full px-4 py-2.5 text-sm bg-[FONDO] border border-[BORDE] rounded-none focus:outline-none focus:border-[COLOR_FOCUS] transition-colors duration-150 appearance-none" />
```

```css
.input, .textarea, .select {
  width: 100%;
  padding: 10px 16px;
  font-size: 13px;
  background: transparent;
  border: 1px solid var(--input-border);
  border-radius: 0;
  transition: border-color 0.15s ease;
}
.input:focus, .textarea:focus, .select:focus {
  outline: none;
  border-color: var(--input-focus-color);
}
```

---

## 5. Tipografía

| Rol | Tailwind | Notas |
|-----|----------|-------|
| H1 hero | `text-4xl md:text-6xl font-bold tracking-tight leading-tight` | Título principal de página |
| H2 sección | `text-2xl md:text-3xl font-bold tracking-tight` | Encabezado de sección |
| H3 card | `text-sm font-semibold` | Título dentro de card |
| Body | `text-sm leading-relaxed opacity-70` | Párrafo estándar |
| Eyebrow | `text-[10px] font-semibold uppercase tracking-widest opacity-50` | Etiqueta sobre un título |
| Caption | `text-[10px] opacity-40` | Texto auxiliar pequeño |

**Patrón de acento en títulos:**
```tsx
<h2 className="font-bold">
  Texto normal{" "}
  <span className="text-[COLOR_ACENTO]">palabra destacada</span>
</h2>
```

---

## 6. Divisores

```tsx
// Línea sutil
<hr className="border-0 border-t border-white/10" />

// Divisor con texto centrado
<div className="flex items-center gap-4 my-6">
  <hr className="flex-1 border-0 border-t border-white/10" />
  <span className="text-xs opacity-30">o</span>
  <hr className="flex-1 border-0 border-t border-white/10" />
</div>
```

---

## 7. Anti-patrones — nunca usar

| ❌ No usar | ✅ Usar en cambio |
|------------|-----------------|
| `rounded-md / lg / full` en botones | `rounded-none` |
| `bg-blue-600` u otro fondo sólido en botón | `bg-transparent` + `border` + `shadow offset` |
| `shadow-lg / shadow-md` (difusa) | `shadow-[2px_2px_0px_COLOR]` (offset) |
| `hover:bg-*` en botones | `hover:shadow-[3px_3px_0px_*]` + `hover:drop-shadow-[0_0_8px_*]` |
| Todas las cards con el mismo color | Un color distinto por categoría via `border-l` |
| `rounded-full` en tags | `rounded-none` en tags |
| `ring-*` en focus de inputs | `border-color` en focus |
| Sombra en cards (`shadow-xl`) | Solo borde sutil + `border-l` de color |
| Cambiar colores del proyecto al refactorizar | Preservar todos los colores originales — solo cambiar forma |
| Asumir colores cuando no están definidos | Preguntar por la paleta antes de generar UI |

---

## 8. Instrucciones para Claude Code

Al recibir una tarea de UI en cualquier proyecto de Iván Solís, aplicar este sistema sin necesidad de que se indique explícitamente en cada mensaje:

1. **Leer la paleta de colores del proyecto antes de tocar cualquier componente** — buscar en `tailwind.config`, variables CSS, o archivos de tema
2. **Preservar todos los colores originales** — este sistema solo cambia forma y comportamiento, nunca colores
3. Aplicar `rounded-none` en todos los elementos interactivos (botones, inputs, tags)
4. Generar botones con `bg-transparent` + `border` + `box-shadow offset`
5. En hover de botones: aumentar offset de sombra + agregar `drop-shadow` del mismo color para efecto glow
6. En active de botones: reducir sombra a 1px + `translate(1px, 1px)` + remover glow
7. Si hay múltiples cards de categorías, asignar un color distinto a cada una vía `border-l`
8. Nunca usar `shadow-lg`, `shadow-md` ni ninguna sombra difusa
9. Tags y badges siempre `rounded-none` con solo borde
10. **Si no hay paleta definida o visible, preguntar antes de generar cualquier componente con color**
11. Al refactorizar UI existente: cambiar solo `border-radius`, `box-shadow` y comportamiento de hover — dejar `color`, `background-color` y toda la paleta intacta

---

*Design System — Iván Solís v2.1*
*Aplicable a: Next.js + Tailwind CSS, HTML + CSS puro, React, cualquier framework web*
*Regla crítica: preservar paleta original del proyecto — solo cambia forma, nunca color*
