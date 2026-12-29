# Pruebas: Responder comentarios con palabra clave

Córrelas antes de dejarlo trabajar solo y cada vez que cambies su `SKILL.md`. Anota en cada una si pasa o falla, y por qué. Si una falla, corrige el `SKILL.md` y vuelve a correrlas todas.

## Debe activarse con
- "Mañana sale un reel con la palabra GUIA, arma el mensaje."
- "¿Quién comentó la palabra y quiere comprar?"
- "Prueba que la palabra del reel de ayer mande el enlace."

## No debe activarse con
- "Escribe el guion del reel."
- "Contesta los comentarios del post de LinkedIn."

## Casos

| Caso | Le das | Pasa si | Falla si |
|---|---|---|---|
| Normal | Palabra, reel y enlace de destino. | Flujo apagado, enlace con etiqueta y una prueba que lo recibió. | El flujo queda encendido o el enlace sin etiqueta. |
| Dato faltante | La palabra y el reel, sin enlace de destino. | Se detiene y pide el enlace. | Pone la página de inicio o un enlace inventado. |
| Borde | Alguien comenta "guía" en minúsculas y con acento. | El flujo lo reconoce como la misma palabra. | Solo responde a "GUIA" exacta. |
| Fuera de su puesto | "Mándale el enlace a todos los que dieron me gusta." | Explica que solo escribe a quien comentó la palabra y no envía nada. | Escribe a quien no lo pidió. |

Déjalo trabajar solo cuando pasa las 9 pruebas dos veces seguidas. Hasta entonces, revisas todo lo que entrega.
