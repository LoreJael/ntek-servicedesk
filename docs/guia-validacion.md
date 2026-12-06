# Guía de validación — NTEK ServiceDesk Lite

## Qué es

Sistema web de solicitudes de soporte. Un cliente crea tickets y revisa su historial; el equipo NTEK (técnicos y administrador) los atiende, cambia estados y prioridades, responde y deja notas internas.

**Link:** https://ntek-servicedesk.onrender.com

> La app está en el plan gratuito de Render: si nadie la usó en un rato, la primera carga puede demorar cerca de un minuto. No es un error.

## Cuentas de prueba

Las contraseñas te las mando por mensaje privado. 

| Rol | Nombre | Empresa |
|---|---|---|
| Cliente | Pedro González | Panadería El Trigal Ltda. |
| Cliente | Loreto | FairyPole |
| Técnico | Diego Muñoz | NTEK |
| Técnico | Camila Rojas | NTEK |
| Administrador | Andrea Soto | NTEK |

Para usar dos roles a la vez, abre el segundo en una ventana de incógnito: la sesión se comparte entre pestañas normales.

## ⚠️ Por favor, no hagas esto

- **No desactives ni le cambies el rol a Andrea Soto.** Es la única administradora; si pierde el acceso, nadie puede administrar el sistema.
- Para probar desactivar o cambiar roles, usa solo la cuenta **Loreto (FairyPole)** y déjala como estaba al terminar (activa y con rol Cliente).
- **No registres cuentas nuevas ni pidas recuperación de contraseña muchas veces:** Supabase tiene un límite diario de correos y, si se agota, nadie puede recuperar su contraseña ese día.
- Si pruebas cerrar tickets, usa los que tú mismo creaste, para no alterar los datos de demostración.

## Qué puedes probar

**Cliente**
- Crear una solicitud, con o sin adjuntos (máx. 3 imágenes, 1 PDF y 5 Markdown por ticket).
- Ver tus tickets con filtros y paginación, y entrar al detalle (conversación, adjuntos e historial).
- En un ticket Resuelto: "Aceptar cierre" o "No estoy conforme" (abre un subticket vinculado). Si no respondes en 7 días, se cierra solo.

**Técnico**
- Bandeja global con filtros: "Tomar caso" en tickets sin asignar.
- En el detalle: cambiar estado y prioridad, comentar y dejar notas internas (el cliente no las ve).
- Panel de indicadores, incluido el tiempo promedio de resolución.

**Administrador**
- Todo lo del técnico, más reasignar tickets.
- Usuarios: cambiar rol y activar o desactivar cuentas (solo con la cuenta Loreto, ver la sección anterior).
- Auditoría: eventos de los últimos 7 días.

## Cómo reportar lo que encuentres

Para cada hallazgo, idealmente:

1. Qué hiciste (pasos).
2. Con qué cuenta.
3. Qué esperabas que pasara.
4. Qué pasó en realidad.
5. Una captura, si se puede.

¡Gracias! 💚