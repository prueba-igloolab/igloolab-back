# Gestión de Productos — Backend (Node.js + Express + TypeORM)

API REST para gestionar un catálogo de productos. Implementada en **TypeScript** con **Express**, **TypeORM** (MySQL), **Zod** para validación y **dotenv** para configuración.

> Paquete: `igloolab-backend`

---

## 🧩 Funcionalidad (cómo trabaja)

- **Endpoints** bajo el prefijo `/api` (alineado con el frontend):
  - `GET    /api/products` → Lista todos los productos (orden DESC por `id`).
  - `POST   /api/products` → Crea un producto (valida con Zod).
  - `DELETE /api/products/:id` → Elimina un producto por id.
- **Entidad** `Product` mapeada a la tabla `products`:
  - `id` (BIGINT auto-incremental)
  - `name` (VARCHAR 255)
  - `description` (TEXT)
  - `price` (DECIMAL(10,2)) — se guarda como string en BD y se expone como **number** al frontend.
- **CORS** configurable vía `CORS_ORIGIN` (por defecto `*`).
- **TypeORM** con `synchronize: true` para crear/actualizar la tabla en desarrollo automáticamente.

---

## 🧱 Arquitectura rápida

```
src/
├─ server.ts                 # arranque de Express y montaje de rutas
├─ env.ts                    # lectura y validación de variables (.env)
├─ data-source.ts            # configuración de TypeORM (MySQL)
├─ routes/
│  └─ products.ts            # CRUD de productos
├─ entity/
│  └─ Product.ts             # entidad TypeORM
└─ validators/
   └─ productValidator.ts    # esquema Zod para POST
```

- **Scripts** (package.json):
  - `dev` → `ts-node-dev --respawn --transpile-only src/server.ts`
  - `build` → `tsc`
  - `start` → `node dist/server.js`

---

## ⚙️ Requisitos

- **Node.js 18+ (ideal 20.x)**
- **MySQL 8** (puede funcionar en 5.7+)
- Acceso para crear BD y tablas (o una BD ya creada).

---

## 🚀 Ejecución

1. Instalar dependencias

```bash
npm install
```

2. Verificar conexión a MySQL y permisos sobre la BD indicada en `.env`.

3. Desarrollo (recomendado)

```bash
npm run dev
```

Arranca en `http://localhost:3000`. **Healthcheck:** `GET /health` → `{ ok: true }`

4. Producción

```bash
npm run build
npm start
```

Genera `dist/` y ejecuta `dist/server.js`.

---

## 🧪 Probar endpoints (ejemplos)

**Listar**

```bash
curl http://localhost:3000/api/products
```

**Crear**

```bash
curl -X POST http://localhost:3000/api/products   -H "Content-Type: application/json"   -d '{"name":"Estetoscopio","description":"Acero inoxidable","price":199.50}'
```

**Eliminar**

```bash
curl -X DELETE http://localhost:3000/api/products/1
```

**Respuesta típica (GET /api/products)**

```json
[
  {
    "id": 2,
    "name": "Tensiómetro",
    "description": "Brazo digital",
    "price": 129.0
  },
  {
    "id": 1,
    "name": "Termómetro",
    "description": "IR sin contacto",
    "price": 89.9
  }
]
```

---

## 📝 Notas y buenas prácticas

- `synchronize: true` está **habilitado** para acelerar desarrollo. En producción, **desactívalo** y usa migraciones.
- El campo `price` se persiste como `DECIMAL(10,2)` para evitar errores de punto flotante.
- El DTO convierte `price` a **number** antes de responder al frontend, manteniendo consistencia con el tipo esperado.
- Si ves errores de CORS, ajustá `CORS_ORIGIN` al origen real del frontend.
- Asegurá índices y políticas de seguridad en MySQL (usuarios mínimos, password fuerte, etc.).

---

## 🔌 Conexión con el frontend

En el frontend (Vite) define:

```env
VITE_API_URL=http://localhost:3000/api
```

Así, las llamadas de `src/api.ts` funcionarán sin cambios.

---

## 🧯 Solución de problemas

- **`Falta la variable de entorno DB_HOST`** → Revisá tu `.env` (clave, puerto, nombre de BD).
- **`ECONNREFUSED` / `ER_ACCESS_DENIED_ERROR`** → MySQL no está accesible o credenciales erróneas.
- **`CORS` bloquea la llamada** → Ajustá `CORS_ORIGIN`.

---

## 📦 Dependencias clave

- `express`, `cors`
- `typeorm`, `mysql2`, `reflect-metadata`
- `zod` (validación)
- `dotenv` (configuración)
- `ts-node-dev` (hot reload en dev)
- `typescript`

---

## 🔐 Seguridad mínima sugerida

- No expongas el puerto MySQL en internet sin firewall.
- Usa usuarios con privilegios mínimos para la app.
- Mantén copias de seguridad periódicas de la BD.
- Valida y sanitiza todo input (ya se usa **Zod** en `POST`).

---

## 🗄️ Creación de la base de datos (MySQL)

Podés crear la base **desde cero** con SQL.

### Opción A — Crear estructura mínima (recomendada para dev)

```sql
CREATE DATABASE IF NOT EXISTS gestion_productos;
USE gestion_productos;

CREATE TABLE IF NOT EXISTS products (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL
);
```

> En desarrollo, también podés dejar `synchronize: true` (TypeORM) para que cree/actualice la tabla automáticamente.

## 🔐 Credenciales y conexión (cambiar según entorno)

Editá tu archivo `.env` con las credenciales **reales** de tu entorno (local, QA, prod). Ejemplo:

```env
# Puerto del backend
PORT=3000

# Conexión MySQL — CAMBIAR según tu entorno
DB_HOST=127.0.0.1       # o el host de tu servidor/servicio
DB_PORT=3306            # puerto MySQL
DB_USER=tu_usuario      # usuario con permisos en la BD
DB_PASS=tu_password     # contraseña del usuario
DB_NAME=gestion_productos   # nombre de la BD (o igloolab si usás el dump)

# Origen permitido para CORS (frontend)
CORS_ORIGIN=http://localhost:5173
```

> El backend **no arrancará** si falta alguna variable obligatoria. Ver `src/env.ts`.
