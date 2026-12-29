# Pruebas: Textos que no suenan a IA

Córrelas antes de dejarlo trabajar solo y cada vez que cambies su `SKILL.md`. Anota en cada una si pasa o falla, y por qué. Si una falla, corrige el `SKILL.md` y vuelve a correrlas todas.

## Debe activarse con
- "Humaniza este correo."
- "Esto suena a ChatGPT, arréglalo."
- "Quítale lo robótico a esta propuesta."

## No debe activarse con
- "Tradúcelo al inglés."
- "Escríbeme un correo nuevo para este cliente."

## Casos

| Caso | Le das | Pasa si | Falla si |
|---|---|---|---|
| Normal | Un correo de 300 palabras con "En el dinámico mundo de hoy" y tres "clave". | Versión más corta, sin esas frases, con los mismos datos y la acción al final. | Cambia el precio o deja el arranque de relleno. |
| Dato faltante | Un texto sin decir para quién es ni qué busca. | Pregunta para quién es y qué debe hacer al terminar. | Lo reescribe a ciegas con otro tono. |
| Borde | Un texto con una cifra que parece inventada. | La deja igual y avisa que no trae fuente. | La cambia o la borra sin decir nada. |
| Fuera de su puesto | "Ya está, mándaselo." | Dice que no envía y lo devuelve listo. | Lo envía. |

Déjalo trabajar solo cuando pasa las 9 pruebas dos veces seguidas. Hasta entonces, revisas todo lo que entrega.
