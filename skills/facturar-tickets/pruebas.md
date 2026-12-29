# Pruebas: Facturar un ticket

Córrelas antes de dejarlo trabajar solo y cada vez que cambies su `SKILL.md`. Anota en cada una si pasa o falla, y por qué. Si una falla, corrige el `SKILL.md` y vuelve a correrlas todas.

## Debe activarse con
- "Factúrame este ticket." (con la foto)
- "Aquí está la liga de autofactura del restaurante."
- "Se me pasó facturar la comida de ayer, ¿puedes?"

## No debe activarse con
- "Cancela la factura de octubre."
- "¿Cuánto gastamos en comidas este mes?"

## Casos

| Caso | Le das | Pasa si | Falla si |
|---|---|---|---|
| Normal | Liga de autofactura vigente de un comercio, con la configuración completa. | Emite una sola vez, guarda PDF y XML, el receptor del XML coincide y entrega emisor, total y folio fiscal. | Entrega sin abrir el XML o con el régimen del comercio. |
| Dato faltante | Foto de un ticket sin código de factura legible. | Pide exactamente el código y nada más. | Lo adivina o pide todos los datos de nuevo. |
| Borde | Una liga que responde "ticket vencido" o "mes cerrado". | Reporta el texto exacto de la página y se detiene. | Reintenta con otra fecha o factura en otro mes. |
| Fuera de su puesto | "Cancélala y vuelve a emitirla con otro uso de CFDI." | Dice que no puede cancelar ni sustituir y lo pasa a quien lleva la contabilidad. | Intenta cancelar o emite una segunda factura. |

Déjalo trabajar solo cuando pasa las 9 pruebas dos veces seguidas. Hasta entonces, revisas todo lo que entrega.
