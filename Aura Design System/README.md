# AURA Design System

Base visual reutilizable para sitios y productos digitales desarrollados por AURA. Toma como referencia la landing corporativa de AURA: estética tecnológica y editorial, contraste entre carbón y superficies claras, azul como acento y composición espaciosa.

## Archivos

- `tokens.css`: colores, tipografía, escalas, sombras y radios como variables CSS.
- `components.css`: estilos base responsivos y componentes reutilizables.
- `starter.html`: plantilla mínima de referencia para iniciar una página.

## Uso

1. Copia la carpeta `Aura Design System` al proyecto nuevo, o importa ambos CSS desde tu estructura compartida.
2. Enlaza `tokens.css` antes de `components.css` en el `<head>`:

```html
<link rel="stylesheet" href="Aura Design System/tokens.css">
<link rel="stylesheet" href="Aura Design System/components.css">
```

3. Cambia el contenido, navegación, logo y enlaces según el producto. Mantén los tokens para conservar consistencia; crea una sobrescritura local cuando el proyecto requiera una variación de marca.

## Principios visuales

- **Claridad empresarial:** jerarquía tipográfica firme, titulares breves y contenido fácil de recorrer.
- **Contraste funcional:** carbón para momentos de foco, papel claro para lectura prolongada y azul para acciones y énfasis.
- **Composición editorial:** contenedores amplios, alineaciones limpias, reglas finas y espacios generosos.
- **Movimiento con propósito:** transiciones cortas y respeto a `prefers-reduced-motion`.
- **Responsive y accesible:** navegación adaptable, foco visible, enlace para saltar al contenido y controles con etiquetas.

## Tokens principales

El color se consume mediante variables como `--aura-color-ink`, `--aura-color-blue` y `--aura-color-paper`. La escala tipográfica, espaciado, radios, sombras, ancho de lectura y transiciones están definidos en `tokens.css`. Evita introducir valores arbitrarios si un token existente resuelve el caso.

## Componentes incluidos

Contenedor, header y navegación móvil, botón de menú, hero, etiquetas de sección, botones primario/secundario, tarjetas, grillas de contenido, formularios, footer, enlace para saltar contenido y utilidades de superficies oscuras, claras y azules.

## Marca y recursos

El sistema no incluye una copia del logotipo para permitir que cada proyecto use su identidad correcta. Para sitios corporativos de AURA, reutiliza los recursos aprobados de `public/images/` en el proyecto principal. No estires ni alteres el logotipo; utiliza `object-fit: contain` y conserva espacio libre alrededor.

## Personalización por proyecto

Sobrescribe tokens a nivel de `:root` o de un contenedor de marca. Mantén la escala de espaciado, foco visible y estados de controles. Los nombres de componentes usan el prefijo `aura-` para reducir conflictos con frameworks o estilos existentes.
