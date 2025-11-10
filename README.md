# AppSeminario – Inventario CRUD

Aplicación completa para administrar productos, sucursales y stock construida con **Angular 18**, **Node.js + Express** y **PostgreSQL**, preparada para ejecutarse con Docker o de forma local.

## Arquitectura

| Carpeta | Descripción |
|---------|-------------|
| `web/`  | Frontend Angular standalone con Angular Material, autenticación por JWT y un diseño oscuro responsivo. Se publica con Nginx dentro del contenedor `web`. |
| `api/`  | API REST Node.js/Express que expone CRUD de productos, sucursales y stock, además de autenticación JWT. Utiliza Sequelize/Knex (según implementación) para conectarse a PostgreSQL. |
| `docker-compose.yml` | Orquesta tres servicios: `db` (PostgreSQL 16), `api` (Node) y `web` (Angular build estático servido con Nginx). |

Flujo general:

1. El usuario ingresa vía `/login`, recibe un JWT y lo almacena en `localStorage`.
2. El interceptor del frontend adjunta el JWT en cada petición al backend.
3. La API valida credenciales y opera sobre PostgreSQL.

## Requisitos

- **Opción recomendada (Docker):** Docker Engine 24+ y Docker Compose Plugin.
- **Opción manual (sin Docker):**
  - Node.js 20+
  - Angular CLI (`npm install -g @angular/cli`)
  - PostgreSQL 16 (o compatible)

## Ejecución con Docker (recomendada)

```bash
git clone https://github.com/econtrerascl/AppSeminario.git
cd AppSeminario
docker compose up --build
```

Servicios expuestos:

- Frontend: <http://localhost:4200>
- API: <http://localhost:3000>
- PostgreSQL: `localhost:55432` (usuario `app`, contraseña `app`, base `inventario`)

Las credenciales por defecto del login: `admin@demo.com / admin123`.

## Ejecución local sin Docker

1. **Base de datos:** crea una base PostgreSQL `inventario` y actualiza las variables en `api/.env`.
2. **API**
   ```bash
   cd api
   npm install
   npm run start:dev      # o el script disponible en package.json
   ```
3. **Frontend**
   ```bash
   cd web
   npm install
   npm start
   ```
4. Abre <http://localhost:4200>.

## Flujo de desarrollo

1. Haz cambios en `web/` o `api/`.
2. Ejecuta pruebas/linting según scripts de cada paquete.
3. Para probar el entorno dockerizado después de cambios en el frontend:
   ```bash
   docker compose build web
   docker compose up -d web
   ```

## Ramas

Los cambios actuales se publican en la rama `feature/inventario-app`. Abre un PR contra `main` cuando quieras fusionar.
