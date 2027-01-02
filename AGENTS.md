## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Redacción de artículos de espíritus

Al crear o completar cualquier ficha de espíritu en `src/content/entidades/*.mdx`, aplica **siempre** la regla obligatoria definida en `.agents/rules/articulos-espiritus.md`, garantizando estos 6 apartados en cada artículo:
1. Historia y carácter del espíritu.
2. Para qué es bueno / para qué suele pedírsele.
3. Color o colores con los que trabaja su energía y velas.
4. Ofrendas, licores, inciensos y atenciones que le gustan.
5. Fechas de celebración (sin inventar fechas si no existe una fija documentada).
6. Oración (si tiene) con enlace directo a su ficha en `/oraciones/` o `/conjuros/`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
