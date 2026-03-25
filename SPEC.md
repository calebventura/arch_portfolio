# Portfolio SPA — Especificación Técnica y de Contenido
**Caleb Ventura · Cloud Solutions Architect | Microservices Engineer**

---

## 1. Visión general

### Objetivo
Posicionar a Caleb Ventura como Cloud Solutions Architect y Microservices Engineer con experiencia real en AWS, backend distribuido y arquitectura cloud-native. El sitio debe convertir visitantes en conversaciones profesionales: entrevistas, consultoría, networking técnico.

### Mensaje central
> "No solo sé programar — entiendo cómo diseñar sistemas serios que responden a necesidades de negocio."

### KPI de éxito
- En menos de 20 segundos el visitante entiende: quién es Caleb, qué resuelve, cuál es su stack y por qué contactarlo.
- CTAs visibles sin scroll en hero.
- 0 frases genéricas de autoayuda o marketing inflado.

---

## 2. Audiencias objetivo

| Audiencia | Qué busca | Qué debe encontrar |
|---|---|---|
| Reclutadores | Lectura rápida y escaneable | Título, stack, diferenciadores, CTA de contacto |
| Hiring Managers / CTOs | Profundidad y criterio | Decisiones arquitectónicas, trade-offs, outcomes |
| Founders / Partners | Traducción negocio → tecnología | Resultados, liderazgo técnico, lenguaje claro |
| Ingenieros Senior | Validación técnica | Consistencia entre discurso, stack y casos reales |

---

## 3. Stack tecnológico del SPA

| Categoría | Decisión | Razón |
|---|---|---|
| Framework | **React + Vite** | SPA liviana, build rápido, ecosistema maduro |
| Lenguaje | **TypeScript** | Coherente con el stack de Caleb, type-safe |
| Estilos | **Tailwind CSS** | Utilidades de diseño, dark mode fácil, sin CSS bloat |
| Animaciones | **Framer Motion** | Microtransiciones sutiles, scroll-triggered |
| Íconos | **Lucide React** | Limpio, ligero, coherente con diseño técnico |
| Despliegue | **Vercel / Netlify** | Zero-config, CDN global, HTTPS automático |
| SEO | Meta tags + Open Graph | Headings semánticos, estructura accesible |

---

## 4. Paleta visual y diseño

### Dirección estética
Sobria, técnica y premium. Inspirada en herramientas de arquitectura y dashboards de ingeniería — no en portfolios creativos de agencia.

### Paleta recomendada (dark mode primario)
```
Background principal:  #0A0F1E  (navy profundo)
Background secundario: #0F1729  (dark slate)
Superficie de cards:   #111827  (gray-900)
Borde sutil:           #1E293B  (slate-800)
Texto primario:        #F1F5F9  (slate-100)
Texto secundario:      #94A3B8  (slate-400)
Acento principal:      #3B82F6  (blue-500)
Acento hover:          #60A5FA  (blue-400)
Acento success/tag:    #10B981  (emerald-500)
```

### Tipografía
```
Headings:  Inter / Space Grotesk — peso 600-700
Body:      Inter — peso 400, line-height 1.7
Mono/tags: JetBrains Mono / Fira Code — para badges técnicos
```

### Elementos gráficos
- Fondo hero: grid sutil de puntos o líneas inspirado en diagramas de arquitectura
- Badges de tecnología con icono + texto en formato `pill`
- Cards con borde sutil y hover con elevación leve
- Separadores de sección con degradado o línea fina

---

## 5. Estructura del SPA — Secciones y contenido

### 5.1 Navbar
- Logo/nombre: `Caleb Ventura` (izquierda)
- Links: Sobre mí · Stack · Proyectos · Principios · Experiencia · Contacto
- CTA derecha: botón `Contactar` (azul sólido)
- Comportamiento: sticky, con fondo con blur al hacer scroll
- Mobile: hamburger menu con slide-in

---

### 5.2 Hero

**Función:** Primera impresión. Comunicar identidad y valor en menos de 5 segundos.

```
[Badge animado]: "Disponible para roles senior"   ← opcional, si aplica

[H1]: Caleb Ventura

[H2/subtítulo]: Cloud Solutions Architect
                Microservices Engineer

[Párrafo breve]:
Diseño arquitecturas cloud escalables sobre AWS, enfocadas en
microservicios, sistemas distribuidos y soluciones backend de alto impacto.
Con experiencia en integraciones asíncronas, contenedores y
plataformas cloud-native para entornos empresariales.

[Métricas rápidas]:
  4+ años     |    AWS     |    Enterprise    |    Microservices
  experiencia |  certified |    platforms     |    specialist

[CTAs]:
  [Ver proyectos →]    [Contactarme]    [↓ Descargar CV]
```

**Elemento visual:** Grid de nodos/flujos animados sutilmente en el fondo. Sin foto obligatoria — el contenido es el protagonista.

**Qué NO hacer:** barras de progreso, foto casual, frases como "apasionado por la tecnología".

---

### 5.3 Resumen ejecutivo

**Función:** Síntesis de alto nivel para quien escanea. Puente entre el hero y el detalle.

```
[Título de sección]: En qué me especializo

[Párrafo]:
Ingeniero orientado al diseño de soluciones cloud y backend escalable,
con experiencia construyendo arquitecturas de microservicios, integraciones
distribuidas y plataformas sobre AWS. Combina criterio técnico, visión de
arquitectura y enfoque pragmático para llevar necesidades de negocio a
sistemas mantenibles, seguros y evolutivos.

[Highlights / pills]:
AWS  ·  Microservices  ·  Distributed Systems  ·  Node.js
TypeScript  ·  Containers  ·  Event-Driven  ·  Serverless
```

---

### 5.4 Sobre mí

**Función:** Humanizar el perfil sin perder profesionalismo. Responde quién es Caleb como profesional.

```
[Párrafo principal]:
Caleb trabaja en la intersección entre arquitectura cloud, backend y sistemas
distribuidos. Su foco está en diseñar soluciones que escalen correctamente,
se mantengan con el tiempo y resuelvan problemas reales de negocio sin caer
en sobreingeniería.

[Grid de áreas de foco — 4 cards]:
┌─────────────────────────┐  ┌─────────────────────────┐
│ ☁ Arquitectura          │  │ ⚙ Diseño de             │
│   cloud-native          │  │   microservicios         │
│ Plataformas escalables  │  │ Servicios desacoplados   │
│ sobre AWS con criterio  │  │ y evolutivos             │
└─────────────────────────┘  └─────────────────────────┘
┌─────────────────────────┐  ┌─────────────────────────┐
│ 🔗 Integración entre    │  │ ◈ Enfoque pragmático     │
│   servicios             │  │   de ingeniería          │
│ Async, eventos y APIs   │  │ Complejidad justa,       │
│ bien diseñadas          │  │ resultado real           │
└─────────────────────────┘  └─────────────────────────┘
```

---

### 5.5 Stack y especialidades

**Función:** Mostrar amplitud tecnológica organizada por dominio — no una nube caótica de logos.

**Texto introductorio:**
> Tecnologías y prácticas con las que diseño, integro y opero soluciones cloud modernas.

**Categorías (grid de cards por dominio):**

| Dominio | Tecnologías |
|---|---|
| ☁ Cloud | AWS (EC2, Lambda, ECS, Fargate, S3, RDS, DynamoDB, CloudWatch) |
| ⚡ Backend | Node.js, TypeScript, Java, Python |
| 🏗 Arquitectura | Microservices, Distributed Systems, Event-Driven, Serverless |
| 🗄 Data | RDS (PostgreSQL/MySQL), DynamoDB, Redis |
| 📦 Containers | Docker, ECS, Fargate, EKS / Kubernetes |
| 🔗 Integration | API Gateway, SQS, SNS, EventBridge |
| 🛠 Practices | Well-Architected, CI/CD, IaC (CDK/Terraform), Observability, Security by Design |

**Regla:** Cada tecnología debe estar en exactamente una categoría. Sin logos sin contexto.

---

### 5.6 Casos de arquitectura (Proyectos destacados)

**Función:** Mayor peso técnico del sitio. Demostrar experiencia a través de decisiones, no tareas.

**Texto introductorio:**
> Más que implementar servicios, mi trabajo se centra en diseñar arquitecturas que respondan correctamente al contexto técnico y de negocio.

**Estructura obligatoria por caso:**
```
[Nombre del caso]
[Badge de dominio]: Cloud Processing / Microservices / Event-Driven / etc.

Contexto          → Qué problema existía y por qué era un reto real
Limitación/Reto   → Qué constraints técnicos o de negocio había
Decisión          → Qué arquitectura se eligió y por qué (trade-offs)
Stack             → Tecnologías específicas utilizadas
Resultado/Impacto → Qué mejoró, qué se habilitó, qué se resolvió
```

**Caso 1 — Procesamiento masivo de archivos en AWS**
- **Contexto:** Flujo de procesamiento de archivos pesados donde Lambda alcanzaba sus límites de tiempo de ejecución y memoria.
- **Reto:** Escalar sin reescribir la lógica de negocio ni introducir complejidad operacional innecesaria.
- **Decisión:** Migrar a arquitectura desacoplada: S3 como trigger → SQS como buffer → ECS/Fargate como procesador controlado. Lambda relegado a orquestación ligera.
- **Stack:** AWS S3, SQS, ECS, Fargate, CloudWatch, TypeScript
- **Resultado:** Eliminación de timeouts, procesamiento estable bajo carga variable y arquitectura alineada al perfil de la carga real.

**Caso 2 — Microservicio de validaciones compartidas**
- **Contexto:** Múltiples proyectos replicaban lógica de validación con variaciones mínimas, generando inconsistencias y deuda técnica.
- **Reto:** Centralizar sin crear acoplamiento rígido ni un único punto de falla crítico.
- **Decisión:** Servicio independiente con API bien definida, versionable y desplegable de forma autónoma. Contrato claro entre consumidores.
- **Stack:** Node.js, TypeScript, API Gateway, Docker, ECS
- **Resultado:** Reducción de duplicación, validaciones consistentes entre equipos y posibilidad de evolucionar reglas centralmente sin afectar consumidores.

**Caso 3 — Arquitectura de integraciones asíncronas**
- **Contexto:** Sistema con múltiples dominios que necesitaban comunicarse sin acoplamiento directo y soportar picos de carga.
- **Reto:** Garantizar resiliencia ante fallos parciales sin sacrificar consistencia eventual.
- **Decisión:** Arquitectura orientada a eventos con SNS para fanout, SQS para consumo controlado y EventBridge para enrutamiento por reglas de negocio. Dead-letter queues para manejo de errores.
- **Stack:** AWS SNS, SQS, EventBridge, Lambda, Node.js
- **Resultado:** Desacoplamiento real entre dominios, resiliencia operativa ante picos y trazabilidad de eventos en producción.

**Caso 4 — Plataforma backend para entorno enterprise (seguros/telecomunicaciones)**
- **Contexto:** Cliente en sector seguros o telecomunicaciones con procesos críticos, alta disponibilidad requerida y cargas variables.
- **Reto:** Diseñar sobre AWS cumpliendo estándares de seguridad y disponibilidad del sector.
- **Decisión:** Arquitectura multi-capa con VPC bien segmentada, servicios gestionados de AWS, IaC con CDK para reproducibilidad y CI/CD automatizado.
- **Stack:** AWS (VPC, RDS, ECS, ALB), CDK, GitHub Actions, TypeScript
- **Resultado:** Plataforma estable en producción, deploys automatizados y fundaciones cloud-native replicables.

---

### 5.7 Principios arquitectónicos

**Función:** Diferenciar a Caleb por su forma de pensar. Eleva el perfil de "ingeniero que usa herramientas" a "arquitecto con criterio".

**Texto de apertura:**
> Mi enfoque de arquitectura parte de principios prácticos: construir sistemas que resuelvan hoy, pero que también puedan evolucionar mañana.

**Principios (7 cards con título + descripción breve):**

1. **Diseñar para evolución, no solo para entrega**
   Un sistema bien diseñado es el que puede cambiar sin romperse. El diseño inicial debe dejar puertas abiertas sin sobrediseñar.

2. **Desacoplar donde aporta valor real**
   El desacoplamiento tiene un costo. Solo se aplica donde el beneficio de independencia supera la complejidad añadida.

3. **Escalabilidad pragmática antes que sobreingeniería**
   Escalar lo que necesita escalar, cuando lo necesita. No construir para cargas hipotéticas que quizás nunca lleguen.

4. **Observabilidad desde el inicio**
   Un sistema sin visibilidad es un sistema que no puedes operar. Logs estructurados, métricas y trazas son parte del diseño, no un agregado final.

5. **Seguridad y mantenibilidad como parte del diseño**
   No son capas que se añaden después. Seguridad por diseño, código legible y deuda técnica controlada son decisiones de arquitectura.

6. **Alinear arquitectura con contexto de negocio**
   La mejor arquitectura técnica que ignora las restricciones de negocio es una arquitectura equivocada. El contexto manda.

7. **Preferir simplicidad operativa cuando sea posible**
   Un sistema simple que cumple sus objetivos supera a uno complejo que los cumple también. La complejidad tiene un costo operacional real.

---

### 5.8 Experiencia profesional

**Función:** Credibilidad cronológica con narrativa de arquitectura — no un CV literal.

**Formato:** Timeline vertical con cards expandibles.

---

**Softtek** · Backend / Cloud Engineer
*Cliente: RIMAC Seguros* · [Año inicio] – [Año fin]

- Diseño de arquitecturas de microservicios sobre AWS para plataforma de seguros enterprise.
- Desarrollo de APIs y servicios backend en Node.js y TypeScript bajo estándares de alta disponibilidad.
- Integración asíncrona entre servicios usando SQS, SNS y EventBridge.
- Despliegue de contenedores en ECS/Fargate con CI/CD automatizado.
- Modelado de datos relacionales y NoSQL (RDS + DynamoDB) según patrones de acceso.

---

**OSC Top Solutions Group** · Cloud Solutions / Microservices Engineer
*Cliente: Entel Perú* · [Año inicio] – [Año fin]

- Arquitectura de soluciones backend distribuidas para plataforma de telecomunicaciones.
- Diseño e implementación de microservicios reutilizables con contratos API bien definidos.
- Procesamiento de eventos a escala usando arquitecturas event-driven sobre AWS.
- Implementación de observabilidad: logs estructurados, alertas y dashboards en CloudWatch.
- Colaboración con equipos de negocio para traducir requerimientos a decisiones de arquitectura.

---

**Sectores con experiencia:**
`Seguros` · `Telecomunicaciones` · `Plataformas enterprise`

---

### 5.9 Validación profesional / Impacto

**Función:** Reforzar confianza con datos concretos, sin testimonios largos.

**Formato:** Grid de métricas o afirmaciones de contexto.

```
┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│    4+ años       │  │   2 sectores     │  │   Enterprise     │  │   7 dominios     │
│  de experiencia  │  │  de experiencia  │  │   platforms      │  │  de stack cloud  │
│  en AWS y cloud  │  │ enterprise       │  │  en producción   │  │  cubiertos       │
└──────────────────┘  └──────────────────┘  └──────────────────┘  └──────────────────┘
```

**Afirmaciones de contexto (alternativa sin números):**
- Experiencia diseñando soluciones para cargas empresariales reales.
- Sistemas distribuidos en producción con alta disponibilidad.
- Integraciones asíncronas y procesamiento desacoplado a escala.
- Arquitectura cloud-native alineada a Well-Architected Framework.

---

### 5.10 CTA final y contacto

**Función:** Cerrar el recorrido con acción directa e inequívoca.

```
[Headline]:
¿Buscas a alguien que pueda diseñar soluciones cloud sólidas
y conversar con criterio técnico sobre arquitectura?

[Subtext]:
Estoy disponible para roles de arquitectura, liderazgo técnico
y proyectos de diseño cloud-native.

[Botones]:
  [✉ Enviar email]    [LinkedIn →]    [GitHub →]    [↓ Descargar CV]
```

**Regla crítica:** El email debe ser un `mailto:` directo. Sin formularios complejos. Sin captcha. Máximo 1 clic para contactar.

---

### 5.11 Footer

```
Caleb Ventura · Cloud Solutions Architect · 2025
[LinkedIn]  [GitHub]  [Email]

Diseñado y construido con criterio de arquitectura.
```

---

## 6. Comportamiento e interacciones

### Navegación
- Scroll suave entre secciones (`scroll-behavior: smooth`)
- Navbar con indicador de sección activa (highlight en link)
- Progress indicator opcional en top de página

### Animaciones (Framer Motion)
- **Hero:** fade-in + slide-up al cargar (staggered por elemento)
- **Secciones:** fade-in al entrar en viewport (`whileInView`)
- **Cards:** hover con leve elevación (`y: -4px`, sombra suave)
- **Badges/pills:** sin animación — estáticos para lectura limpia
- **Regla global:** duración máxima 0.4s, easing `easeOut`. Cero animaciones en loop.

### Responsive
| Breakpoint | Comportamiento |
|---|---|
| Mobile (`< 768px`) | Stack vertical, cards a full width, nav colapsada |
| Tablet (`768–1024px`) | Grid 2 columnas para cards, nav visible |
| Desktop (`> 1024px`) | Layout completo, grid 3–4 cols donde aplique |

---

## 7. Performance y SEO

### Performance targets
- **LCP** < 2.5s
- **CLS** < 0.1
- **FCP** < 1.5s
- Lighthouse score objetivo: 90+ en todas las categorías

### SEO
```html
<title>Caleb Ventura — Cloud Solutions Architect | Microservices Engineer</title>
<meta name="description" content="Cloud Solutions Architect y Microservices Engineer especializado en AWS, backend distribuido y arquitecturas cloud-native. Diseño sistemas escalables para entornos enterprise.">
<meta property="og:title" content="Caleb Ventura — Cloud Solutions Architect">
<meta property="og:description" content="...">
<meta property="og:image" content="/og-image.png">
```

### Accesibilidad
- Contraste mínimo WCAG AA en todo texto
- `aria-label` en todos los íconos sin texto
- Foco visible con outline en elementos interactivos
- Headings semánticos: H1 → H2 → H3 sin saltos

---

## 8. Estructura de archivos del proyecto

```
portafolio_arch/
├── public/
│   ├── favicon.ico
│   ├── og-image.png
│   └── cv-caleb-ventura.pdf         ← CV descargable
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── ExecutiveSummary.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Stack.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Principles.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Impact.tsx
│   │   │   └── Contact.tsx
│   │   └── ui/
│   │       ├── Badge.tsx
│   │       ├── Card.tsx
│   │       ├── Button.tsx
│   │       └── SectionWrapper.tsx
│   ├── data/
│   │   ├── projects.ts              ← Datos de casos de arquitectura
│   │   ├── stack.ts                 ← Stack por categorías
│   │   ├── experience.ts            ← Experiencia profesional
│   │   └── principles.ts            ← Principios arquitectónicos
│   ├── hooks/
│   │   └── useScrollSpy.ts          ← Navbar activo por sección
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── tailwind.config.ts
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 9. Checklist de validación

| Estado | Criterio |
|---|---|
| ☐ | El hero comunica quién es Caleb y qué hace en < 5 segundos |
| ☐ | El posicionamiento cloud architect/microservices se entiende en < 20 segundos |
| ☐ | Los proyectos muestran decisiones y trade-offs, no listas de tareas |
| ☐ | El stack está organizado por dominios sin tecnologías irrelevantes |
| ☐ | Los principios arquitectónicos tienen título + explicación concreta |
| ☐ | La experiencia tiene bullets de contribución, no descripción de responsabilidades genéricas |
| ☐ | El CTA de contacto es visible y requiere máximo 1 clic |
| ☐ | El sitio es responsive y legible en mobile |
| ☐ | No hay barras de progreso de skills, porcentajes ni frases infladas |
| ☐ | El tono es técnico, sobrio y consistente en todas las secciones |
| ☐ | Lighthouse 90+ en Performance, Accessibility, Best Practices, SEO |
| ☐ | Dark mode funcional con contraste WCAG AA |

---

## 10. Restricciones y anti-patrones

**Prohibido:**
- Barras de progreso de habilidades (ej. "AWS: 90%") — no aportan credibilidad
- Frases genéricas: "apasionado por la tecnología", "proactivo", "trabajo en equipo"
- Logos sin contexto de dominio o sin agrupación
- Proyectos presentados como listas de tareas
- Formulario de contacto complejo — solo mailto directo
- Animaciones en loop, parallax agresivo o transiciones largas
- Estética de template obvia o portfolio creativo de agencia
- Presentar a Caleb como full-stack generalista

**Obligatorio:**
- Tono senior, técnico y seguro en cada frase
- Cada tecnología vinculada a un caso de uso real
- Trade-offs explícitos en cada proyecto
- CTAs en hero Y en sección de contacto
- Footer con nombre + rol + links directos

---

*Especificación generada y optimizada a partir del documento base del portafolio de Caleb Ventura.*
*Versión lista para desarrollo — 2025.*
