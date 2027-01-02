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

## Redacción de artículos de oraciones

Al crear o actualizar cualquier oración en `src/content/oraciones/*.mdx`, aplica **siempre** la regla obligatoria definida en `.agents/rules/articulos-oraciones.md`, garantizando:
1. Categoría visible del tipo de oración en la parte superior (`Elevación`, `Exorcismo / Liberación`, `Protección y resguardo`, `Descruce y limpieza`, `Claridad y discernimiento`, `Salud / Sanación`, `Hogar, camino y prosperidad` o `Devoción, alabanza y perdón`) reflejada en `categoria` y al inicio de `contexto`.
2. Procedencia y fuentes explícitas (con mención obligatoria a *La Santa Cruz de Caravaca* y las *rueditas de entrenamiento* cuando provenga de ese libro).
3. Contexto y preparación sobria sugerida.
4. Texto completo de la oración con ortografía limpia y cierre tradicional.
5. Criterio espiritual y notas de prudencia (`notaMedica: true` en toda oración de salud/sanación).
6. Enlaces internos relacionados hacia `/enciclopedia/`, `/cortes/` o `/conjuros/`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
