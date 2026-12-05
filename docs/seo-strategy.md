# SEO integral — AURA Inteligencia Digital

Estado de trabajo: preparado en el código local. La versión publicada debe actualizarse mediante el flujo habitual de GitHub/Cloudflare antes de que Google pueda leer estos cambios.

## 1. Auditoría técnica inicial

Inspección del HTML fuente local y respuestas del sitio público `https://aura.inteligencia-digital.workers.dev/`.

### Crítico

- **El sitemap no está publicado todavía.** En la versión que responde Cloudflare, `/sitemap.xml` devuelve `404`; por eso Google no puede descubrirlo ni recibir la URL desde robots hasta que se publique este cambio.
- **La conversión comercial requiere una decisión.** `CONTACT_EMAIL` está vacío en `script.js`; el formulario no envía y lo informa al usuario. Configurar un correo real o conectar un endpoint aprobado antes de invertir en tráfico.
- El footer muestra el aviso de privacidad como pendiente. Publicar el aviso revisado por AURA antes de habilitar medición o captar datos personales.

### Importante

- Antes de este trabajo faltaban canonical absoluto, Twitter Card y URL/imagen OG explícitas.
- El sitio tenía `robots.txt` básico, pero sin referencia al sitemap. No existe una página de error 404 personalizada en los archivos locales. Cloudflare responde por archivos estáticos; revisar la ruta inexistente después del despliegue.
- La página está en español (`lang="es"`) y también usa titulares de capacidades en inglés. No existe una versión íntegra en inglés, ni `hreflang`; no se debe declarar una alternativa inexistente.
- La landing concentra toda la oferta en una sola URL. Sirve como presencia corporativa inicial; su cobertura para búsquedas comerciales específicas será limitada hasta que haya páginas y recursos útiles por necesidad.

### Ya correctamente implementado

- La home pública y sus recursos principales responden por HTTPS; la página devuelve `200` con `Content-Type: text/html`.
- Hay un solo H1, estructura de secciones con encabezados, navegación por anclas y enlaces internos que encuentran destino.
- La descripción, título, Open Graph básico, metadatos de idioma y un JSON-LD de organización ya existían.
- Las tres imágenes tienen `alt` y dimensiones declaradas. No se encontraron referencias a localhost o a previews en el HTML.
- El HTML estático contiene el contenido principal sin depender de renderizado cliente. El JavaScript aporta navegación y animación; el movimiento reducido está contemplado en CSS.
- El sitio no carga fuentes remotas, analytics ni librerías externas. Tamaños locales actuales: HTML ~17 KB, CSS ~22 KB, JS ~3.3 KB; imágenes: icono 4 KB, logo transparente 39 KB y logo horizontal 181 KB.

### Estado HTTP observado en producción antes de publicar estos cambios

| URL | Estado observado |
| --- | --- |
| `/` | `200 text/html` |
| `/robots.txt` | `200 text/plain`, reglas básicas sin sitemap |
| `/sitemap.xml` | `404` |
| `/public/images/aura-logo.png` | `200 image/png` |
| `/styles.css` | `200 text/css` |
| `/script.js` | `200 text/javascript` |

La consulta de producción se hizo el 4 de diciembre de 2026, antes de desplegar estos archivos. No se confirmó indexación en Google ni se midieron datos de Core Web Vitals de campo.

## 2. Cambios SEO implementados localmente

- Título y descripción enfocados en tecnología empresarial y soluciones digitales.
- Canonical absoluto de home, OG `url`, imagen social y Twitter Card, todos derivados de una única URL de sitio.
- JSON-LD `Organization` y `WebSite`, con marca, URL, logo, slogan e idioma confirmados. No se añadieron domicilio, teléfono, redes, reseñas ni servicios estructurados que no aportaran datos confiables.
- `robots.txt` que permite rastreo y apunta al sitemap; `sitemap.xml` raíz con la única página pública existente.
- `seo.config.json` como fuente de verdad. Cuando cambie el dominio, actualizar `siteUrl` y ejecutar `node scripts/generate-seo.mjs`.
- `scripts/validate-seo.mjs` para validar canonical, robots, sitemap, JSON-LD, encabezados, ALT, anclas y recursos locales.

El sitemap solo lista la página de inicio: no hay páginas independientes que deban indexarse. No se añade `lastmod` porque no hay un registro fiable de última modificación editorial.

## 3. Hipótesis de palabras clave

No se consultó una herramienta de volúmenes, dificultad o tendencias. Los grupos y prioridades son una hipótesis semántica inicial basada en el modelo de negocio y deben validarse en Search Console y con una herramienta de keyword research una vez que exista historial de consultas.

| Grupo | Intención / audiencia | Relevancia | Página sugerida | Idioma | Prioridad |
| --- | --- | --- | --- | --- | --- |
| AURA Inteligencia Digital; AURA tecnología empresarial | Navegacional; personas que validan la marca o un proveedor | Muy alta para demanda de marca | Inicio | Español | P1 |
| desarrollo de software empresarial; software a medida para empresas; empresa de desarrollo de software | Comercial; dirección de TI, operaciones y líderes de producto | Alta | Futura página de ingeniería de software empresarial, con evidencia y alcance concretos | Español | P1 |
| consultoría tecnológica empresarial; soluciones digitales para empresas; transformación digital de empresas | Comercial/investigación; dirección general y tecnología | Alta | Inicio por ahora; futura página de consultoría si AURA define su método y entregables | Español | P1 |
| integración de sistemas empresariales; automatización de procesos empresariales | Comercial por problema; operaciones y tecnología | Alta | Futura página de integración y automatización con escenarios reales | Español | P2 |
| desarrollo de plataformas empresariales; sistemas de gestión personalizados | Comercial; organizaciones con necesidades fuera de herramientas estándar | Alta | Ingeniería de software o página dedicada si hay contenido suficiente | Español | P2 |
| desarrollo de tiendas en línea; plataformas de comercio electrónico | Comercial; empresas que venden en línea | Media/alta, confirmar el foco real | Página especializada solo si AURA desea ofrecerla actualmente | Español | P2 |
| inteligencia de datos para empresas | Investigación/comercial; dirección y analítica | Media; alcance actual de la oferta no se debe exagerar | Recurso educativo primero; servicio solo con oferta confirmada | Español | P3 |
| custom business software development; enterprise software solutions; business systems integration | Comercial B2B internacional | Alta a futuro; sin página inglesa actual | Futuras páginas `/en/` originales, después de validar mercado y capacidad de atención | Inglés | Futuro |
| business process automation; digital transformation consulting; custom eCommerce development; digital product development | Comercial por necesidad internacional | Media/alta, validar antes de redactar | Contenidos originales en inglés ligados a páginas de servicio reales | Inglés | Futuro |

No crear páginas distintas para sinónimos casi idénticos. La home debe cubrir marca, propuesta empresarial y capacidades; cada landing futura debe resolver una necesidad y tener contenido, proceso, alcance y CTA propios.

## 4. Arquitectura recomendada

### Ahora

- Mantener `/` como home corporativa en español, con secciones actuales y canonical propio.
- Conservar `#nosotros`, `#capacidades`, `#soluciones`, `#filosofia`, `#metodo` y `#contacto` como anclas de navegación, no como páginas de servicio separadas.
- Publicar primero un correo funcional, aviso de privacidad y una página de contacto que explique con claridad cómo se usará la información.

### Evolución cuando exista contenido suficiente

1. Inicio.
2. Capacidades: consultoría empresarial; ingeniería/desarrollo de software; productos digitales.
3. Páginas por problemas respaldados por trabajo real: integración/automatización; comercio digital, si es oferta vigente.
4. Casos o artículos solo con aprobación y evidencia; no inventar clientes ni resultados.
5. Contacto.
6. Recursos/blog editorial con responsables y revisión técnica.

Una página dedicada debe incluir necesidad atendida, para quién es, alcance real, proceso, decisiones de implementación, preguntas frecuentes útiles y un CTA. Si no hay contenido para completar esto, esperar antes de crearla.

## 5. Contenido propuesto

Ideas editoriales, no artículos generados ni publicados. Los encabezados son estructuras de trabajo que debe validar una persona experta antes de escribir.

### Grupo 1: software empresarial

| Tema y palabra principal | Relacionadas, intención y público | Esqueleto H2 | Objetivo y vínculo con AURA |
| --- | --- | --- | --- |
| **Cuándo necesita una empresa software a medida** — desarrollo de software empresarial | software personalizado para empresas, límites del software estándar; evaluación/comercial; dirección y TI | Señales de desajuste · Coste total y riesgos · Opciones antes de desarrollar · Cómo decidir | Ayudar a evaluar el problema; vincular con Digital Engineering sin presionar una compra prematura. |
| **Software estándar vs. software personalizado** — software a medida para empresas | comprar o desarrollar software, integración y mantenimiento; comparativa; dirección financiera y tecnológica | Qué resuelve cada opción · Criterios de comparación · Costos y propiedad · Matriz de decisión | Captar evaluación de alternativas; relacionar la consultoría con una decisión informada. |
| **Cómo elegir una empresa de desarrollo de software** — empresa de desarrollo de software | proveedor de software empresarial, evaluación técnica, soporte; investigación/comercial; compradores B2B | Requisitos y entrevistas · Cómo revisar arquitectura · Entregables/propiedad · Señales de riesgo · Lista de evaluación | Generar confianza con proceso verificable; mostrar cómo AURA aborda proyectos sin afirmaciones de experiencia inventadas. |
| **Qué debe incluir un proyecto de software empresarial** — proyecto de software empresarial | alcance, pruebas, documentación, operación; informacional/comercial; responsables de producto/operaciones | Descubrimiento · Alcance y arquitectura · Seguridad y calidad · Despliegue y mantenimiento · Criterios de aceptación | Explicar el enfoque de Digital Engineering y cualificar consultas. |

### Grupo 2: automatización e integración

| Tema y palabra principal | Relacionadas, intención y público | Esqueleto H2 | Objetivo y vínculo con AURA |
| --- | --- | --- | --- |
| **Procesos empresariales que pueden automatizarse** — automatización de procesos empresariales | automatizar tareas, flujos empresariales; informacional; operaciones | Qué tareas convienen · Datos y excepciones · Riesgos · Cómo priorizar | Ayudar a detectar oportunidades; vincular con automatización solo si sigue en la oferta vigente. |
| **Cómo identificar oportunidades de automatización** — oportunidades de automatización empresarial | análisis de procesos, automatización de tareas; informacional; operaciones/transformación | Mapear procesos · Medir fricción · Evaluar viabilidad · Priorización · Piloto | Facilitar un diagnóstico; conecta con Business Consulting y Engineering. |
| **Beneficios y retos de integrar sistemas empresariales** — integración de sistemas empresariales | API, sistemas conectados, integración de datos; informacional/comercial; TI y operaciones | Cuándo integrar · Patrones de integración · Seguridad y calidad de datos · Operación · Selección de alcance | Atraer consultas sobre interoperabilidad con expectativas realistas. |
| **Cómo planificar una transformación digital** — transformación digital de empresas | estrategia tecnológica empresarial, modernización; informacional/comercial; dirección general y TI | Objetivos medibles · Procesos y personas · Arquitectura · Fases e inversión · Seguimiento | Llevar la conversación a resultados de negocio y consultoría, sin vender una fórmula universal. |

### Grupo 3: comercio electrónico

| Tema y palabra principal | Relacionadas, intención y público | Esqueleto H2 | Objetivo y vínculo con AURA |
| --- | --- | --- | --- |
| **Cómo elegir una plataforma de comercio electrónico** — plataforma de comercio electrónico | eCommerce empresarial, costos de plataforma, integraciones; comparativa; comercio y TI | Modelo de negocio · Catálogo y operación · Integraciones · Escalabilidad y costo · Criterios | Ayudar a elegir con criterios; asociar a Digital Commerce solo tras confirmar el servicio. |
| **Qué debe tener una tienda en línea profesional** — tienda en línea para empresas | checkout, catálogo, pagos, accesibilidad; informacional/comercial; responsables de comercio | Experiencia de compra · Operación · Seguridad · Analítica con consentimiento · Lanzamiento | Aclarar alcance de una tienda moderna y preparar una consulta calificada. |
| **Integrar inventario, comercio electrónico y punto de venta** — integración de inventario y tienda en línea | sistemas POS, inventario en tiempo real; problema/comercial; comercio y operaciones | Sistemas involucrados · Sincronización y conflictos · Datos maestros · Pruebas · Plan de integración | Mostrar la importancia de ingeniería e integración; no afirmar compatibilidad con productos concretos sin validación. |
| **Cómo preparar una tienda en línea para crecer** — escalar comercio electrónico | rendimiento, operación, integraciones; informacional/comercial; empresas en crecimiento | Cuellos de botella · Plataforma y arquitectura · Operación/seguridad · Medición · Plan gradual | Atraer negocios con retos de evolución; conecta con desarrollo e integración. |

### Grupo 4: producto digital y arquitectura modular

| Tema y palabra principal | Relacionadas, intención y público | Esqueleto H2 | Objetivo y vínculo con AURA |
| --- | --- | --- | --- |
| **Qué es el software modular y cuándo conviene** — software modular empresarial | arquitectura modular, componentes reutilizables; informacional; líderes de producto y TI | Concepto · Módulos y límites · Beneficios y costos · Señales para adoptarlo · Ejemplo hipotético claramente señalado | Explicar la filosofía de AURA sin presentarla como caso real. |
| **Ventajas y límites de los sistemas empresariales escalables** — sistemas empresariales escalables | crecimiento de software, rendimiento, arquitectura; informacional; TI y dirección | Qué significa escalar · Métricas · Arquitectura y costos · Complejidad · Plan de evolución | Promover decisiones proporcionadas; conecta con Continuous Evolution. |
| **Cómo diseñar productos digitales reutilizables** — desarrollo de productos digitales | arquitectura de producto, SaaS, componentes; informacional/comercial; fundadores y líderes de producto | Problema común · Configuración frente a personalización · Límites de producto · Validación · Operación | Mostrar Product Development y propiedad intelectual con cuidado contractual. |
| **Proyecto a medida o producto digital: cómo decidir** — desarrollo de producto digital vs software a medida | producto escalable, solución empresarial; comparativa; dirección y producto | Necesidad individual o transversal · Reuso · Modelo de mantenimiento · Riesgos de generalizar · Decisión | Explicar la relación entre proyectos y productos sin prometer reutilización de activos del cliente. |

## 6. Preparación internacional

Por ahora el sitio es una experiencia española única. No se agrega `hreflang` ni un selector de idioma hasta tener una página inglesa completa y revisada. Google indica que las versiones deben enlazarse recíprocamente; una etiqueta apuntando a una traducción inexistente sería incorrecta.

Futuro recomendado: `/es/` y `/en/` para páginas equivalentes, canonical independiente para cada versión, selector de idioma accesible y `hreflang="es"`/`hreflang="en"` recíproco. Antes de migrar la home actual desde `/`, decidir redirecciones y equivalencias; no duplicar el mismo contenido en rutas distintas.

## 7. Rendimiento y medición

- No se instalaron dependencias ni se cargaron recursos de terceros.
- La hoja y el script tienen un tamaño pequeño; revisar la imagen horizontal de logo (181 KB) si PageSpeed la señala, manteniendo el original de marca.
- Sin navegador de laboratorio ni datos CrUX/Search Console no es posible declarar CWV aprobados. Medir después del despliegue en PageSpeed Insights/Lighthouse y con datos de campo. Como referencia general actual: LCP ≤ 2.5 s, INP ≤ 200 ms y CLS ≤ 0.1 en el percentil 75.
- GA4 quedó preparado, no activo: `analytics.measurementId` está vacío y `consentModeConfigured` es `false`. Agregar ID solo cuando exista propiedad y se defina aviso/consentimiento aplicable. No hay seguimiento activo.
- Antes de medir conversiones, habilitar un destino de formulario aprobado y eventos que no transmitan datos personales.

## 8. Google Search Console: pasos manuales

1. Crear una propiedad de prefijo URL para `https://aura.inteligencia-digital.workers.dev/`. Sin un dominio propio no se puede controlar una verificación DNS de dominio; utilizar el método de etiqueta HTML.
2. En el asistente, copiar la etiqueta `google-site-verification` que genere la cuenta y colocarla en `<head>` de `index.html`. No incluir ni inventar el token en el repositorio.
3. Publicar el cambio por GitHub/Cloudflare, comprobar la etiqueta en el HTML público y completar **Verificar** en Search Console.
4. En **Sitemaps**, enviar `https://aura.inteligencia-digital.workers.dev/sitemap.xml` y revisar el estado de lectura y errores.
5. En **Inspección de URLs**, revisar la URL canónica de la home, probar la URL publicada y solicitar indexación si Google aún no la conoce. La solicitud no garantiza indexación.
6. Semanalmente al inicio, revisar páginas indexadas/errores; mensualmente comparar consultas, impresiones, clics, posición y páginas en Rendimiento. Separar marca de consultas no relacionadas con la marca.
7. Cuando AURA controle un dominio propio, añadir su propiedad correspondiente, verificar DNS y decidir el cambio de dominio con redirecciones antes de sustituir el origen configurado.

## 9. Fuentes y límites

- Google recomienda URLs absolutas canónicas en sitemaps, ubicar el sitemap en raíz y permitir su descubrimiento desde robots: [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
- Los idiomas alternativos deben tener versiones reales y referencias recíprocas: [Localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions).
- El marcado `Organization` ayuda a Google a comprender y desambiguar la organización; no garantiza un resultado enriquecido: [Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization).
- Para el dominio `workers.dev`, Search Console se configurará como propiedad de prefijo URL con meta tag cuando el usuario tenga acceso a su cuenta: [Verify site ownership](https://support.google.com/webmasters/answer/9008080).
- Referencias de umbral CWV: [Web Vitals](https://web.dev/articles/vitals).
- No se consultaron Google Keyword Planner, Search Console, Ahrefs, Semrush ni otra fuente de volumen. La lista de keywords es hipótesis cualitativa, sin cifras.
