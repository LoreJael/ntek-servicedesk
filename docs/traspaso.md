# Traspaso — NTEK ServiceDesk Lite

Lista de lo que se entrega a NTEK al cierre de la práctica. Ninguna clave ni contraseña está en este documento ni en el repositorio: los valores se entregan por un canal privado.

## 1. Código y documentación

| Qué | Dónde | Estado |
|---|---|---|
| Código fuente, migraciones, Edge Function y tests | https://github.com/LoreJael/ntek-servicedesk | ✅ |
| README (instalación, despliegue, CI, auditoría) | Raíz del repositorio | ✅ |
| Memoria técnica, pruebas, manual de usuario, guía de validación, modelo de datos, respaldo y restauración | `docs/` | ✅ |
| Definir con NTEK si el repositorio se transfiere a una cuenta de la empresa o se mantiene en la cuenta actual | Conversación con el tutor | ⬜ |

## 2. Servicios externos

Todos están creados con la cuenta personal de la practicante. Para cada uno hay que definir con NTEK si se invita a alguien de la empresa, se transfiere o se recrea siguiendo el README.

|| Servicio | Para qué se usa | Plan | Configurado |
|---|---|---|---|
| Supabase | Base de datos, Auth, Storage, Edge Function `archivar-auditoria` y tareas `pg_cron` | Free | ✅ |
| Render | Hosting del contenedor Docker (`ntek-servicedesk.onrender.com`), despliegue solo si el CI pasa | Free | ✅ |
| GitHub Actions | Ejecuta los 38 tests en cada push | Incluido en GitHub | ✅ |
| Codecov | Reporte de cobertura de los tests | Free | ✅ |
| UptimeRobot | Monitoreo de la URL de Render cada 5 minutos | Free | ✅ |

## 3. Secretos y accesos (se entregan por canal privado)

| Qué | Dónde está configurado | Estado |
|---|---|---|
| `AUDITORIA_CLAVE` | Secretos de la Edge Function en Supabase | ⬜ |
| `auditoria_url` y `auditoria_clave` | Vault de Supabase | ⬜ |
| `CODECOV_TOKEN` | Secrets del repositorio en GitHub | ⬜ |
| Contraseñas de las cuentas de demostración (Pedro, Loreto, Diego, Camila, Andrea) | Supabase Auth | ⬜ |
| Accesos a Supabase, Render, Codecov y UptimeRobot | Según lo acordado en la sección 2 | ⬜ |

La llave `service_role` de Supabase no se usa en el proyecto y no se entrega por escrito: quien administre el proyecto en Supabase la ve en el panel.

## 4. Datos

| Qué | Estado |
|---|---|
| Respaldo nuevo de esquema y datos el día del traspaso, siguiendo `docs/respaldo-restauracion.md` (el último es del 03-11) | ⬜ |
| Archivos de Storage (`adjuntos` y `auditoria`), descargados desde el panel de Supabase, si NTEK los necesita | ⬜ |
| Entrega del respaldo por canal privado (contiene correos y contraseñas cifradas de Auth) | ⬜ |

## 5. Limitaciones conocidas

- **Render Free:** el servicio se suspende sin uso; UptimeRobot lo consulta cada 5 minutos.
- **Supabase Free:** límite diario de correos de Auth (registro y recuperación de contraseña).
- **Cloudflare:** descartado por NTEK por costos; no hay subdominio propio ni HSTS.
- **Supabase CLI:** fijada en v2.117.0, la versión con que se probaron la restauración y el CI.
- **Cobertura en Codecov (~1 %):** los tests prueban sobre todo reglas en SQL, que Codecov no mide (explicado en el README).

## 6. Cierre

| Paso | Estado |
|---|---|
| Demostración final al tutor | ⬜ |
| Entrega de lo indicado en las secciones 1 a 4 | ⬜ |
| Marcar la Etapa 8 como lista en el README | ⬜ |