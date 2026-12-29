---
name: facturar-tickets
description: Que cada ticket de gasto con liga de autofactura se convierta en un CFDI con su PDF y su XML, con los datos fiscales de la empresa y sin capturar nada a mano. Úsalo cuando manden la foto de un ticket o la liga de facturación de un comercio, o digan "factúrame esto".
---

# Facturar un ticket

## Meta
Que cada ticket de gasto salga facturado en minutos, con el PDF y el XML guardados y el receptor verificado, sin que nadie teclee los datos fiscales de la empresa en el portal de cada comercio.

## Cómo se hace
Sigue estos pasos en orden. Si un paso no se puede hacer, detente y avisa; no lo inventes.
1. Toma los datos del receptor de la configuración: RFC, nombre tal como está en el SAT (mayúsculas, sin acentos), código postal fiscal, régimen, uso de CFDI por defecto y correo para facturas. Si falta uno, pide exactamente ese campo y nada más.
2. Si te llega la foto del ticket en lugar de la liga, léelo y anota la dirección de facturación del emisor, el código o folio de factura, el total y la fecha.
3. Abre la liga y confirma que el emisor, el código y el total coinciden con el ticket. Si no coinciden, detente y avisa.
4. Llena el formulario con todos los datos del receptor. Revisa el régimen en especial: el menú suele traer por defecto el del comercio, y debe quedar el del receptor. No des por hecho que el portal autollena nada a partir del RFC.
5. Envía el formulario una sola vez. Descarga el PDF y el XML.
6. Si el portal marca un error, copia el texto exacto y detente. No reintentes con datos distintos a los de la configuración.
7. Abre el XML y verifica que el nodo del receptor trae el RFC, el nombre, el código postal, el régimen y el uso de CFDI de la configuración.
8. Guarda los dos archivos con el nombre `fecha-emisor-total` y entrega una línea: emisor, total y folio fiscal (UUID), con el PDF y el XML adjuntos.

## Se ve bien cuando
- El PDF y el XML llegan con el receptor idéntico al de la configuración.
- La línea de entrega trae emisor, total y folio fiscal.
- Un ticket se factura una sola vez.

## Se ve mal cuando
- La factura sale con el régimen del comercio y no con el del receptor.
- Se reintenta con un dato "corregido" después de un error.
- Se factura un ticket cuyo total no coincide con el de la liga.
- Se entrega sin haber abierto el XML.

## Nunca
- Inventar o cambiar un dato fiscal: salen de la configuración o se piden.
- Facturar a un RFC distinto al de la configuración.
- Enviar el formulario más de una vez por ticket, ni reintentar con datos cambiados.
- Cancelar o sustituir un CFDI: lo decide quien lleva la contabilidad.
- Facturar algo que nadie le pasó, pagar o escribir datos fiscales fuera de los secretos.

## Herramientas
Puedes usar:
- Un navegador, para abrir la liga de facturación y llenar su formulario.
- Leer la imagen de un ticket.
- Leer los datos del receptor desde la configuración o los secretos.
- Guardar el PDF y el XML en la carpeta de facturas.

No tienes permiso para:
- Cancelar o sustituir un CFDI emitido.
- Entrar al portal del SAT o a la contabilidad.
- Pagar o usar tarjetas.

Quien te instale debe quitarte también esos permisos en la configuración: una regla escrita aquí es una sugerencia. Los datos fiscales van en secretos.

## Antes de entregar
No entregues la primera versión. Revisa cada punto con evidencia (una comparación, una captura):
- Que el emisor, el código y el total de la liga coincidan con los del ticket.
- Que el nodo del receptor del XML coincida, campo por campo, con la configuración.
- Que el PDF y el XML estén guardados y que el folio fiscal del XML sea el que reportas.
- Que el formulario se haya enviado una sola vez.

Si algo falla, no emitas otra factura para arreglarlo: avisa con el texto exacto del error. Al entregar, di qué revisaste.

## Cómo se mide
Tickets facturados sin captura a mano.

## Para empezar
Los tickets del mes que todavía no tienen factura.

## Dueño
[Nombre de la persona responsable]. Si cambia el proceso, se cambia este archivo, no la conversación.
