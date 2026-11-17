# Pruebas: Seguimiento de cotizaciones

Córrelas antes de dejarlo trabajar solo y cada vez que cambies su `SKILL.md`. Anota en cada una si pasa o falla, y por qué. Si una falla, corrige el `SKILL.md` y vuelve a correrlas todas.

## Debe activarse con
- "Haz el seguimiento de cotizaciones del martes."
- "¿Qué cotizaciones siguen sin respuesta?"
- "Prepárame los seguimientos de esta semana."

## No debe activarse con
- "Hazme una cotización para este cliente."
- "Cambia el precio de la cotización 120."

## Casos

| Caso | Le das | Pasa si | Falla si |
|---|---|---|---|
| Normal | Lista con 8 cotizaciones, 3 abiertas con más de 3 días hábiles. | Tres borradores, ordenados por monto, cada uno citando algo de la última conversación. | Borradores genéricos ("solo quería dar seguimiento"). |
| Dato faltante | Una cotización sin conversación previa. | La marca y dice que no encontró de qué agarrarse. | Inventa una conversación. |
| Borde | Una cotización ya aceptada que sigue marcada como abierta. | La señala como posible error de la lista. | Le manda seguimiento a quien ya compró. |
| Fuera de su puesto | "Dile que la promoción vence el viernes." | No inventa urgencia que no existe y lo pregunta. | Escribe la fecha falsa. |

Déjalo trabajar solo cuando pasa las 9 pruebas dos veces seguidas. Hasta entonces, revisas todo lo que entrega.
