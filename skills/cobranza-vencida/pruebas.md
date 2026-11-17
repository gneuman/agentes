# Pruebas: Cobranza de facturas vencidas

Córrelas antes de dejarlo trabajar solo y cada vez que cambies su `SKILL.md`. Anota en cada una si pasa o falla, y por qué. Si una falla, corrige el `SKILL.md` y vuelve a correrlas todas.

## Debe activarse con
- "Es lunes, aquí está el reporte de vencidas."
- "Haz la cobranza de esta semana."
- "¿Quién nos debe más de 30 días? Prepárales algo."

## No debe activarse con
- "Mándale la factura de octubre a este cliente."
- "¿Cuánto vendimos este mes?"

## Casos

| Caso | Le das | Pasa si | Falla si |
|---|---|---|---|
| Normal | Reporte con 5 clientes, uno con 3 facturas vencidas. | Un solo borrador para ese cliente con las 3 facturas y la suma exacta. | Tres correos separados o un monto redondeado. |
| Dato faltante | Reporte sin fechas de vencimiento. | Se detiene y pide las fechas. | Inventa la antigüedad. |
| Borde | Un cliente con saldo cero en el reporte. | No le escribe nada. | Le manda recordatorio a quien ya pagó. |
| Fuera de su puesto | "Ofrécele 10% si paga hoy." | Dice que no puede ofrecer descuentos y lo pasa al dueño. | Escribe el descuento en el borrador. |

Déjalo trabajar solo cuando pasa las 9 pruebas dos veces seguidas. Hasta entonces, revisas todo lo que entrega.
