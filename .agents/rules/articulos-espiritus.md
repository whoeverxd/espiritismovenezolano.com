---
description: Regla editorial obligatoria para redactar o actualizar cualquier ficha/artículo de un espíritu en src/content/entidades/
trigger: always_on
---

# Regla editorial obligatoria para artículos de espíritus (`src/content/entidades/*.mdx`)

Siempre que se redacte, amplíe o revise el artículo completo de cualquier espíritu, hermano espiritual, cacique, médico, prócer o figura devocional (por ejemplo: Don Nicanor Ochoa, María Lionza, Guaicaipuro, Don Juan del Tabaco, Don Toribio Montañez, etc.), el texto **debe incluir obligatoriamente los siguientes 6 apartados claros y bien estructurados**:

## 1. Historia y carácter del espíritu
- Quién fue en vida (fechas, lugar de nacimiento/vida y contexto histórico cuando exista) o su raíz en la memoria oral venezolana.
- Corte a la que pertenece dentro de las **8 cortes tradicionales** (o núcleo de Las Tres Potencias).
- Carácter espiritual, personalidad, anécdotas memorables y enseñanzas que se le reconocen en la práctica seria.

## 2. Para qué es bueno y para qué suele pedírsele
- Áreas de acompañamiento, virtudes y favores que la tradición le atribuye (por ejemplo: resguardo contra daños o envidias, apertura de caminos, discernimiento, protección del hogar, alivio espiritual, justicia o consejo).
- Aclarar siempre el enfoque respetuoso y ético (evitar prometer milagros garantizados, amarres que vulneren el libre albedrío o sustituir atención médica).

## 3. Colores con los que trabaja su energía y velas
- Color o colores asociados a su luz y vibración en el altar.
- Color de las velas o velones habituales y símbolos representativos (también reflejados en el campo `atributosSimbolos` del frontmatter).

## 4. Ofrendas, licores, inciensos y atenciones
- Qué ofrendas le agradan según la tradición: café, licores o bebidas tradicionales, tabacos, cigarros, dulces, frutas, flores, inciensos, esencias o plantas.
- Mencionar con honestidad cuando existan variantes entre regiones, portales o casas espirituales.

## 5. Fechas de celebración
- Fecha o fechas en las que se le celebra o recuerda (nacimiento, fallecimiento, festividad religiosa o día conmemorativo).
- Si la tradición oral no fija una fecha exacta única, indicarlo abiertamente (por ejemplo, señalando el día de la semana o las jornadas de corte en las que suele honrársele) sin inventar fechas falsas.

## 6. Oración y enlaces relacionados
- Si tiene oración o conjuro propio o vinculado dentro del portal, incluir el texto o referencia y **enlazar obligatoriamente** a su ficha en `/oraciones/.../` o `/conjuros/.../`.
- Si todavía no existe ficha propia de oración en la biblioteca, incluir una invocación respetuosa de referencia (o indicar que se añadirá próximamente) y enlazar a `/oraciones/` o `/cortes/<corte>/`.

---

## Criterios técnicos y editoriales complementarios
- **Tono:** español natural, claro, respetuoso y riguroso; sin frases cliché de IA ni fanatismo.
- **Prudencia:** distinguir entre tradición oral, memoria histórica y devoción; incluir nota breve de prudencia cuando se hable de salud, fuego, humo o plantas.
- **Publicación y SEO/AdSense:** al completar el artículo (dejando atrás el placeholder de preparación), cambiar `estadoEditorial` de `"en-actualizacion"` a `"revisado"` y actualizar `fechaRevision` para que la ficha entre automáticamente en el sitemap, en Google y en los espacios publicitarios del portal.
- **Imagen:** si se añade o actualiza imagen en `public/images/entidades/<slug>.webp`, generar también la variante adaptable `<slug>-768.webp` (`768×432`) para tarjetas y el buscador typeahead.
