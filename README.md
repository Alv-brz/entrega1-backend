# Backend Ecommerce - Entrega Final

## Descripción

Este proyecto consiste en el desarrollo de un backend para una aplicación de e-commerce utilizando Node.js, Express y MongoDB.

Permite gestionar productos y carritos, incorporando funcionalidades como paginación, filtros, ordenamiento y persistencia de datos.

---

## Tecnologías utilizadas

* Node.js
* Express
* MongoDB (Mongoose)
* Handlebars
* Socket.io

---

## ⚙️ Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/Alv-brz/entrega1-backend.git
```

2. Instalar dependencias:

```bash
npm install
```

3. Crear archivo `.env`:

```env
MONGO_URI=tu_uri_de_mongodb
PORT=8080
```

4. Ejecutar el servidor:

```bash
npm run start
```

---

## Endpoints principales

###  Productos

* GET `/api/products`

  * Query params:

    * `limit`
    * `page`
    * `sort` (asc/desc)
    * `query` (category o status)

Ejemplo:

```
/api/products?limit=2&page=1&sort=asc&query=general
```

---

### 🛒 Carritos

* POST `/api/carts` → Crear carrito
* GET `/api/carts/:cid` → Obtener carrito (con populate)
* POST `/api/carts/:cid/products/:pid` → Agregar producto
* PUT `/api/carts/:cid` → Actualizar carrito completo
* PUT `/api/carts/:cid/products/:pid` → Actualizar cantidad
* DELETE `/api/carts/:cid/products/:pid` → Eliminar producto
* DELETE `/api/carts/:cid` → Vaciar carrito

---

##  Características implementadas

* Paginación de productos
* Filtros por categoría y disponibilidad
* Ordenamiento por precio
* Manejo de errores
* Persistencia con MongoDB
* Fallback a JSON en caso de fallo de conexión
* Uso de populate en carritos
* Actualización parcial y total de recursos

---

## Vistas

* `/` → Lista de productos
* `/realtimeproducts` → Productos en tiempo real (WebSockets)

---

## Pruebas

Las pruebas fueron realizadas con Postman verificando todos los endpoints y sus respectivas respuestas.

---

## 📌 Notas

El proyecto utiliza MongoDB como sistema principal de persistencia mediante Mongoose.

En caso de no contar con conexión a MongoDB (por ejemplo, restricciones de red o configuración local), el sistema implementa un fallback a almacenamiento en archivos JSON, permitiendo que todas las funcionalidades y endpoints sigan operando correctamente.

Esto garantiza la continuidad del funcionamiento del backend independientemente del entorno de ejecución.

---

## 👨‍💻 Autor

Alvaro Berrospi
