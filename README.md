# AURA
Aura es una landing page para una startup tecnológica que desarrolla soluciones inteligentes para empresas

## Sitio

El sitio estático que Cloudflare publica está en `Aura/`.

## SEO

La configuración compartida está en `seo.config.json`. Para regenerar los metadatos del HTML, `Aura/robots.txt` y `Aura/sitemap.xml` después de cambiar la URL base, ejecuta desde la raíz del repositorio:

```sh
node scripts/generate-seo.mjs
node scripts/validate-seo.mjs
```

El informe de auditoría y estrategia está en `docs/seo-strategy.md`; el sistema visual compartido está en `Aura Design System/`.
