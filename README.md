# 🚀 API REST de Productos — Proyecto Final TechLab

Esta es una API REST desarrollada con **Node.js**, **Express**, **Firebase Firestore** y **JWT**, permitiendo gestionar productos mediante operaciones CRUD completas: lectura, creación, actualización total (PUT), actualización parcial (PATCH) y eliminación.

Incluye autenticación basada en tokens JWT, arquitectura por capas, y manejo de errores con códigos claros según los requerimientos del proyecto final.

---

# 📦 Características Principales

-   CRUD completo de productos:
    -   GET (todos)
    -   GET (por ID)
    -   POST (crear)
    -   PUT (actualización total)
    -   PATCH (actualización parcial)
    -   DELETE (eliminar)
-   Autenticación con **JWT**
-   Base de datos en la nube con **Firebase Firestore**
-   Arquitectura profesional por capas:
    -   Routes – Controladores – Servicios – Modelos – Middlewares – Config – Utils
-   Manejo robusto de errores (400, 401, 403, 404, 500)
-   CORS habilitado para frontend
-   Variables de entorno mediante `.env`

---

# 🏗️ Estructura del Proyecto

```
/proyecto
├── index.js
├── package.json
├── .env
├── /routes
│   ├── products.routes.js
│   └── auth.routes.js
├── /controllers
│   ├── products.controller.js
│   └── auth.controller.js
├── /services
│   ├── products.service.js
│   └── auth.service.js
├── /models
│   └── product.model.js
├── /middlewares
│   ├── auth.middleware.js
│   └── notFound.middleware.js
├── /config
│   └── firebase.js
├── /utils
│   └── httpError.js
└── README.md
```

---

# ⚙️ Instalación

### 1️⃣ Clonar el repositorio

```
git clone https://github.com/tu_usuario/tu_repo.git
cd tu_repo
```

### 2️⃣ Instalar dependencias

```
npm install
```

### 3️⃣ Crear archivo `.env`

```env
PORT=3000

# JWT
JWT_SECRET=supersecreto123
AUTH_EMAIL=admin@techlab.com
AUTH_PASSWORD=123456

# Firebase config
FIREBASE_API_KEY=tu_api_key
FIREBASE_AUTH_DOMAIN=tu_auth_domain
FIREBASE_PROJECT_ID=tu_project_id
FIREBASE_STORAGE_BUCKET=tu_storage_bucket
FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
FIREBASE_APP_ID=tu_app_id
```

### 4️⃣ Ejecutar el servidor

```
npm run start
```

---

# 🔥 Autenticación (JWT)

La API usa **Bearer Token**.

## 🔐 Login

```
POST /auth/login
```

Body:

```json
{
    "email": "admin@techlab.com",
    "password": "123456"
}
```

Respuesta:

```json
{
    "message": "Login exitoso",
    "token": "Bearer eyJhbGciOi..."
}
```

Usar este token en rutas protegidas:

```
Authorization: Bearer <token>
```

---

# 📚 Endpoints de Productos (CRUD Completo)

---

## 📘 GET — Obtener todos los productos

```
GET /api/products
```

---

## 📘 GET — Obtener un producto por ID

```
GET /api/products/:id
```

---

## 🟢 POST — Crear producto (requiere token)

```
POST /api/products/create
Authorization: Bearer <token>
Content-Type: application/json
```

Ejemplo Body:

```json
{
    "name": "Osito Premium",
    "price": 49.99,
    "description": "Suave, apto para bebés",
    "stock": 10
}
```

---

## 🟡 PUT — Actualización completa del producto (requiere token)

```
PUT /api/products/:id
Authorization: Bearer <token>
Content-Type: application/json
```

Body requerido (todos los campos):

```json
{
    "name": "Producto actualizado",
    "price": 99.99,
    "description": "Nueva descripción",
    "stock": 50
}
```

---

## 🟠 PATCH — Actualización parcial (requiere token)

```
PATCH /api/products/:id
Authorization: Bearer <token>
Content-Type: application/json
```

Ejemplo Body (parcial):

```json
{
    "price": 59.99
}
```

---

## 🔴 DELETE — Eliminar un producto (requiere token)

```
DELETE /api/products/:id
Authorization: Bearer <token>
```

Respuesta:

```json
{
    "message": "Producto eliminado correctamente"
}
```

---

# 🛠️ Manejo de Errores

| Código  | Descripción                   |
| ------- | ----------------------------- |
| **400** | Error en datos enviados       |
| **401** | Token no enviado              |
| **403** | Token inválido                |
| **404** | Ruta o producto no encontrado |
| **500** | Error interno                 |

---

# 🔥 Firebase Firestore

## ✔️ Crear Firestore

1. Firebase Console
2. Firestore Database
3. **Create Database → Production mode**
4. Región recomendada: `us-central1`

## ✔️ Crear colección inicial

-   Nombre: **products**
-   Documento inicial:

```json
{
    "name": "Test product",
    "price": 100
}
```

## ✔️ Reglas (solo desarrollo)

```txt
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

---

# 🎓 Créditos

Proyecto final desarrollado para **TechLab**, aplicando:

-   Node.js + Express
-   Firebase Firestore
-   JWT
-   Arquitectura modular
-   Buenas prácticas de APIs REST

---
