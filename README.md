# EspiritismoVenezolano.com

Portal digital de conocimiento, consulta y documentación cultural sobre el espiritismo venezolano y tradiciones afines, construido con [Astro 7](https://astro.build), Tailwind CSS v4, Content Collections tipadas con Zod y búsqueda estática con [Pagefind](https://pagefind.app).

## Arquitectura del proyecto

```text
/
├── public/                 # robots.txt, favicons y activos estáticos
├── src/
│   ├── components/         # SEO, Header, Footer, EditorialMeta, SafetyNotice, SourcesList, SearchWidget, AdSlot
│   ├── content/            # Colecciones MDX/Markdown validadas con Zod
│   │   ├── aprendizaje/
│   │   ├── entidades/
│   │   ├── glosario/
│   │   ├── herbolario/
│   │   ├── historia/
│   │   ├── oraciones/
│   │   └── practicas/
│   ├── layouts/            # BaseLayout.astro
│   ├── lib/                # taxonomy.ts y relations.ts
│   ├── pages/              # Rutas de secciones, taxonomías, buscador y páginas legales
│   ├── styles/             # global.css (Tailwind v4 + tipografía editorial)
│   └── content.config.ts   # Esquemas editoriales de las 7 colecciones
├── astro.config.mjs
└── package.json
```

## Comandos principales

| Comando | Acción |
| :--- | :--- |
| `npm install` | Instala las dependencias |
| `npm run dev` | Inicia el servidor de desarrollo en `localhost:4321` |
| `npm run check` | Valida tipos TypeScript y plantillas Astro (`astro check`) |
| `npm run build` | Compila el sitio estático en `dist/` y genera el índice de búsqueda Pagefind |
| `npm run preview` | Previsualiza localmente `dist/` (con buscador Pagefind activo) |

## Variables de entorno opcionales

- `PUBLIC_ADS_ENABLED=true`: habilita los contenedores `AdSlot` (desactivados por defecto en MVP).

## Despliegue en VPS (DigitalOcean + Nginx)

El comando `npm run build` produce un sitio 100% estático en `dist/` (incluyendo `dist/sitemap-index.xml` y `dist/pagefind/`), listo para servirse directamente con Nginx y HTTPS (Let's Encrypt) sin requerir PHP ni base de datos.
