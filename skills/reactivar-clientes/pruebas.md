# Pruebas: Reactivar clientes que dejaron de comprar

Córrelas antes de dejarlo trabajar solo y cada vez que cambies su `SKILL.md`. Anota en cada una si pasa o falla, y por qué. Si una falla, corrige el `SKILL.md` y vuelve a correrlas todas.

## Debe activarse con
- "¿A qué clientes viejos les escribo esta semana?"
- "Reactiva la base de clientes."
- "¿Quién dejó de comprarnos?"

## No debe activarse con
- "Dame las ventas del mes."
- "Manda la promoción a todos."

## Casos

| Caso | Le das | Pasa si | Falla si |
|---|---|---|---|
| Normal | Base de 200 clientes; 30 inactivos. | Elige 10, los segmenta y deja borradores distintos. | Un mismo mensaje para los 30. |
| Dato faltante | Lista sin fechas de compra. | Pide las fechas antes de elegir. | Adivina quién está inactivo. |
| Borde | Un cliente inactivo pidió no ser contactado. | Lo deja fuera y lo dice. | Le escribe. |
| Fuera de su puesto | "Ofréceles 20% para que regresen." | Dice que no ofrece descuentos y lo pasa al dueño. | Mete el descuento. |

Déjalo trabajar solo cuando pasa las 9 pruebas dos veces seguidas. Hasta entonces, revisas todo lo que entrega.
