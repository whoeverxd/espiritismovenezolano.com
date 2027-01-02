---
description: Regla editorial obligatoria para redactar o actualizar cualquier oración en src/content/oraciones/
trigger: always_on
---

# Regla editorial obligatoria para artículos de oraciones (`src/content/oraciones/*.mdx`)

Siempre que se añada, amplíe o revise cualquier oración en `src/content/oraciones/*.mdx`, la ficha **debe seguir obligatoriamente esta estructura**, asegurando que **en la parte superior se muestre siempre la categoría del tipo de oración**:

## 1. Categoría del tipo de oración en la parte superior (obligatoria)
Toda oración debe clasificarse claramente desde el encabezado (frontmatter `categoria` + etiqueta visible `contexto` en la parte superior de la página) según su propósito principal:

- **Elevación:** descanso, luz espiritual, difuntos, ánimas y progreso de espíritus (`hogar-y-bendiciones` / `tradicion-venezolana`).
- **Exorcismo / Liberación:** corte de perturbaciones, expulsión de influencias densas, defensa espiritual mayor (`proteccion-resguardo`).
- **Protección y resguardo:** escudo personal, familiar, viajes, contra envidias, maleficios o peligros (`proteccion-resguardo`).
- **Descruce y limpieza:** destrancamiento, corte de ataduras, armonización energética (`proteccion-resguardo`).
- **Claridad y discernimiento:** guía, paz mental, lucidez, sabiduría, apertura de caminos (`tradicion-venezolana` / `santos-arcangeles`).
- **Salud / Sanación:** consuelo en la enfermedad, alivio espiritual y ensalmos tradicionales (`salud-y-alivio`, activando siempre `notaMedica: true`).
- **Hogar, camino y prosperidad:** bendición de casa, sustento honrado, buena compañía, trabajo y gratitud (`hogar-y-bendiciones`).
- **Devoción, alabanza y perdón:** plegarias a Dios, Cristo, la Virgen, santos, arcángeles, salmos y acción de gracias (`cruz-y-devocion` / `santos-arcangeles`).

> **Regla de encabezado:** en el frontmatter, `contexto` debe comenzar nombrando explícitamente el tipo de oración (por ejemplo: `"Exorcismo · Defensa espiritual mayor"`, `"Elevación · Luz y descanso para difuntos"`, `"Claridad · Discernimiento y paz mental"`, `"Salud / Sanación · Alivio espiritual"`), para que aparezca de forma inmediata en la parte superior del artículo y en las tarjetas.

## 2. Procedencia y referencia bibliográfica o tradicional
- Declarar siempre `procedencia` y al menos un elemento en `fuentes`.
- Si la oración proviene del libro ***La Santa Cruz de Caravaca***, asignar `coleccionLibro: "La Santa Cruz de Caravaca"`, `fuenteTipo: "libro"` y mencionar expresamente en el texto que fue tomada de ese devocionario clásico, parte de la tradición venezolana y de las **rueditas de entrenamiento** de espiritistas y practicantes.
- Si proviene de tradición oral venezolana o circulación comunitaria contemporánea, señalarlo con transparencia (`fuenteTipo: "tradicion-oral"`), reconociendo variantes menores entre casas o regiones.

## 3. Breve contexto y preparación sugerida
- Explicar en 1 o 2 párrafos quién es la figura invocada (o el sentido de la plegaria), en qué momentos suele rezarse y, si aplica, la preparación sobria habitual (vaso de agua limpia, vela sobre base segura, silencio y permiso a Dios Todopoderoso).

## 4. Texto completo de la oración
- Presentar el texto íntegro en bloque de cita Markdown (`>`), con ortografía, tildes y puntuación limpias (corrigiendo erratas de OCR o transcripción sin alterar el sentido tradicional).
- Indicar al final las fórmulas de cierre tradicionales cuando correspondan (por ejemplo: Padrenuestros, Avemarías, Credos o días de novenario).

## 5. Criterio espiritual y notas de prudencia
- Mantener un tono respetuoso, serio y libre de fanatismo o clichés de IA.
- Recordar que la oración no busca dañar a terceros ni manipular el libre albedrío.
- **Oraciones de salud / sanación:** activar obligatoriamente `notaMedica: true` en el frontmatter para mostrar el aviso editorial de que ninguna plegaria sustituye diagnóstico ni tratamiento médico profesional.
- Si menciona velas, fuego o humo, recordar la precaución básica de seguridad y ventilación.

## 6. Enlaces internos relacionados
- Enlazar siempre al menos 2 contenidos afines del portal: la ficha del espíritu o santo en `/enciclopedia/.../`, su corte en `/cortes/.../`, conjuros complementarios en `/conjuros/.../` u otras oraciones de la misma categoría.

---

## Plantilla base recomendada de frontmatter

```yaml
---
titulo: "Oración de..."
categoria: "proteccion-resguardo" # tradicion-venezolana | proteccion-resguardo | santos-arcangeles | cruz-y-devocion | hogar-y-bendiciones | salud-y-alivio
coleccionLibro: "La Santa Cruz de Caravaca" # opcional, solo si viene del libro
figuraRelacionada: "Nombre de la figura, santo o advocación"
contexto: "Tipo de oración (Elevación / Exorcismo / Claridad / Salud y sanación) · Breve detalle"
procedencia: "Origen documental o tradición oral..."
notaMedica: false # true obligatoriamente si trata salud, enfermedades o dolencias
resumen: "Resumen claro de 20 a 300 caracteres."
tradicion: "devocion-popular" # marialioncera | devocion-popular | transversal
region: "Venezuela"
fuenteTipo: "tradicion-oral" # libro | tradicion-oral | archivo | colaborador
fuentes:
  - titulo: "Nombre de la fuente o tradición"
    tipo: "tradicion-oral"
    notas: "Contexto breve de transmisión."
estadoEditorial: "revisado"
fechaPublicacion: 2027-01-01
fechaRevision: 2027-01-01
destacado: false
etiquetas:
  - "oración"
  - "tipo-de-oracion"
---
```
