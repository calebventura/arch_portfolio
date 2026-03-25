# Plan de fases — Desarrollo del Portfolio SPA
**Caleb Ventura · Cloud Solutions Architect**

---

## Resumen de fases

| Fase | Nombre | Entregable principal | Prioridad |
|------|--------|----------------------|-----------|
| 1 | Fundación del proyecto | Scaffold funcional con Vite + React + TS + Tailwind | Crítica |
| 2 | Layout base | Navbar + Footer + SectionWrapper + sistema de scroll | Alta |
| 3 | Above the fold | Hero + Resumen ejecutivo | Alta |
| 4 | Perfil y stack | Sobre mí + Stack y especialidades | Alta |
| 5 | Proyectos | Casos de arquitectura (sección de mayor peso técnico) | Alta |
| 6 | Criterio técnico | Principios arquitectónicos + Experiencia profesional | Media |
| 7 | Conversión | Impacto / validación + CTA final de contacto | Media |
| 8 | Animaciones y UX | Framer Motion + microinteracciones + scroll behavior | Media |
| 9 | Calidad y entrega | Responsive, SEO, accesibilidad, performance, deploy | Crítica |

---

## Fase 1 — Fundación del proyecto

**Objetivo:** Tener el proyecto corriendo localmente con todas las dependencias y configuración base lista.

### Tareas
- [ ] Inicializar proyecto con Vite + React + TypeScript
- [ ] Instalar y configurar Tailwind CSS v3
- [ ] Instalar Framer Motion, Lucide React
- [ ] Configurar fuentes: Inter + JetBrains Mono (Google Fonts o local)
- [ ] Configurar paleta de colores en `tailwind.config.ts`
- [ ] Crear estructura de carpetas según SPEC.md
- [ ] Crear archivos de datos (`/src/data/`) con todo el contenido estático
- [ ] Setup básico de `App.tsx` y `main.tsx`
- [ ] Verificar que el servidor de desarrollo corre sin errores

### Entregable
Pantalla en blanco con estilos base cargados, fuentes correctas y datos disponibles. `npm run dev` funciona.

---

## Fase 2 — Layout base

**Objetivo:** Tener la estructura de navegación y contenedores funcionando correctamente.

### Tareas
- [ ] `Navbar.tsx` — sticky, blur al scroll, links internos, CTA "Contactar"
- [ ] Mobile menu — hamburger con slide-in panel
- [ ] Scroll spy — link activo según sección visible (`useScrollSpy` hook)
- [ ] `Footer.tsx` — nombre, rol, links externos, copyright
- [ ] `SectionWrapper.tsx` — contenedor reutilizable con padding, id y max-width
- [ ] Smooth scroll configurado globalmente
- [ ] Verificar navegación entre secciones en desktop y mobile

### Entregable
Navbar funcional con scroll spy + footer. Esqueleto de la página con secciones vacías identificadas por ID.

---

## Fase 3 — Above the fold (Hero + Resumen ejecutivo)

**Objetivo:** Lo primero que ve el visitante debe funcionar perfectamente y comunicar el valor en segundos.

### Tareas
- [ ] `Hero.tsx` — nombre, título, propuesta de valor, texto soporte
- [ ] Métricas rápidas en hero (4+ años, AWS, Enterprise, Microservices)
- [ ] Tres CTAs del hero: Ver proyectos / Contactarme / Descargar CV
- [ ] Fondo sutil de hero — grid de puntos o nodos SVG animado
- [ ] `ExecutiveSummary.tsx` — párrafo + pills de tecnologías
- [ ] `Badge.tsx` — componente reutilizable para pills/tags técnicos
- [ ] `Button.tsx` — variantes: primary, secondary, ghost

### Entregable
Primera pantalla completa y funcional. Visualmente impactante. CTAs operativos.

---

## Fase 4 — Perfil y stack

**Objetivo:** Contextualizar quién es Caleb y qué domina, de forma organizada.

### Tareas
- [ ] `About.tsx` — párrafo central + grid de 4 cards de áreas de foco
- [ ] `Stack.tsx` — grid de cards por dominio tecnológico (7 categorías)
- [ ] `Card.tsx` — componente reutilizable con variantes
- [ ] Iconos por categoría de stack (Lucide React)
- [ ] Layout responsive: 2 cols en tablet, 3-4 en desktop, 1 en mobile

### Entregable
Secciones "Sobre mí" y "Stack" completas y responsivas.

---

## Fase 5 — Proyectos / Casos de arquitectura

**Objetivo:** La sección de mayor credibilidad técnica. Cada caso debe comunicar decisión + resultado.

### Tareas
- [ ] `Projects.tsx` — contenedor de la sección con intro y grid
- [ ] `ProjectCard.tsx` — card expandible con: nombre, badge, contexto, decisión, stack, resultado
- [ ] Estado expand/collapse por card (sin modal — expansión inline)
- [ ] Badges de dominio por proyecto (color-coded)
- [ ] 4 casos completos poblados desde `/src/data/projects.ts`
- [ ] Indicador visual de stack usado en cada proyecto

### Entregable
4 casos de arquitectura completos, expandibles, con contenido real y jerarquía visual clara.

---

## Fase 6 — Criterio técnico (Principios + Experiencia)

**Objetivo:** Mostrar la forma de pensar y el historial profesional con narrativa, no listado de tareas.

### Tareas
- [ ] `Principles.tsx` — 7 cards con título corto + explicación de 2 líneas
- [ ] `Experience.tsx` — timeline vertical con 2+ posiciones
- [ ] `ExperienceCard.tsx` — empresa, cliente, período, bullets de contribución
- [ ] Badges de sector: Seguros, Telecomunicaciones, Enterprise
- [ ] Layout de timeline responsive (línea vertical en desktop, stack en mobile)

### Entregable
Secciones de principios y experiencia completas con narrativa técnica sólida.

---

## Fase 7 — Conversión (Impacto + Contacto)

**Objetivo:** Cerrar el recorrido con datos de credibilidad y una acción de contacto inequívoca.

### Tareas
- [ ] `Impact.tsx` — grid de 4 métricas/afirmaciones de contexto
- [ ] `Contact.tsx` — headline de cierre, subtexto, 4 CTAs: email / LinkedIn / GitHub / CV
- [ ] Enlace `mailto:` directo (sin formulario)
- [ ] Links a LinkedIn y GitHub configurados
- [ ] Descarga de CV desde `/public/cv-caleb-ventura.pdf`

### Entregable
Sección de impacto con métricas reales + bloque de contacto funcional con todos los links activos.

---

## Fase 8 — Animaciones y UX

**Objetivo:** Pulir la experiencia con microtransiciones que refuercen el feel premium sin distraer.

### Tareas
- [ ] Animaciones de entrada por sección con `whileInView` (Framer Motion)
- [ ] Stagger en grupos de cards (hero métricas, stack, principios)
- [ ] Hover states en cards: elevación leve (`y: -4`, sombra suave)
- [ ] Fade-in del navbar al hacer scroll
- [ ] Transición en expand/collapse de project cards
- [ ] Verificar que ninguna animación supera 0.4s de duración
- [ ] Reducir/eliminar animaciones si `prefers-reduced-motion` está activo

### Entregable
Sitio con animaciones sutiles, consistentes y accesibles. Sin nada invasivo.

---

## Fase 9 — Calidad y entrega

**Objetivo:** Sitio listo para producción. Performante, accesible, bien posicionado y deployado.

### Tareas
- [ ] **Responsive final** — revisar todos los breakpoints en Chrome DevTools
- [ ] **SEO** — meta tags, Open Graph, `<title>`, headings semánticos
- [ ] **Accesibilidad** — aria-labels, contraste WCAG AA, foco visible, nav por teclado
- [ ] **Performance** — lazy loading de secciones, optimizar assets, verificar LCP/CLS
- [ ] **Favicon** y Open Graph image (`/public/`)
- [ ] **Lighthouse audit** — objetivo 90+ en las 4 categorías
- [ ] **Build de producción** — `npm run build` sin errores ni warnings
- [ ] **Deploy** — Vercel o Netlify con dominio personalizado opcional
- [ ] Validar checklist completo de SPEC.md

### Entregable
Sitio en producción, accesible por URL pública, Lighthouse 90+. Checklist de SPEC.md al 100%.

---

## Dependencias entre fases

```
Fase 1 (Fundación)
    └── Fase 2 (Layout base)
            ├── Fase 3 (Hero + Resumen)
            ├── Fase 4 (About + Stack)
            ├── Fase 5 (Proyectos)        ← mayor complejidad
            ├── Fase 6 (Principios + Experiencia)
            └── Fase 7 (Impacto + Contacto)
                    └── Fase 8 (Animaciones)
                            └── Fase 9 (Calidad + Deploy)
```

Fases 3–7 son **independientes entre sí** una vez que Fase 2 está lista. Se pueden trabajar en cualquier orden o en paralelo.

---

## Fase actual

> **Iniciando Fase 1 — Fundación del proyecto**
