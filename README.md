# Medical Services API 🏥

API REST profesional desarrollada con **NestJS**, **TypeScript**, **TypeORM** y **PostgreSQL** para la gestión de servicios médicos y autenticación de usuarios.

---

## 🏗️ Arquitectura y Decisiones de Diseño

### Arquitectura Modular
Se ha seguido una **Arquitectura de Módulos** propia de NestJS. Esto permite que el sistema sea escalable y fácil de mantener, separando los dominios de `Auth`, `Users` y `MedicalServices`.
- **Controllers**: Manejo de rutas y documentación Swagger.
- **Services**: Lógica de negocio y persistencia de datos.
- **DTOs**: Validación estricta de datos de entrada con `class-validator`.

### Modelado de Datos
Se diseñó un esquema relacional optimizado en PostgreSQL:
- **Users**: Almacena credenciales (con hashing bcrypt) y roles (`ADMIN`, `CLIENT`).
- **MedicalServices**: Almacena información detallada de los servicios, con soporte para **Eliminación Lógica (`deletedAt`)**.

### Estrategia de Autenticación (JWT)
Se implementó la autenticación basada en **JWT (JSON Web Tokens)** mediante Passport.js.
- **Justificación**: Es una solución *stateless* ideal para APIs REST, permitiendo autorización segura mediante roles sin sobrecargar la base de datos en cada petición.

---

## 🚀 Requisitos y Configuración

### 1. Requisitos Previos
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) iniciado.
- [Node.js](https://nodejs.org/) (v16 o superior).

### 2. Configuración de Entorno
Crea un archivo `.env` en la raíz del proyecto basándote en el archivo `.env.example`:

```bash
cp .env.example .env
```

Asegúrate de configurar las siguientes variables:
- `DB_PASSWORD`: Tu contraseña de PostgreSQL.
- `JWT_SECRET`: Una clave segura para los tokens (puedes usar una cadena aleatoria).

### 3. Instalación y Ejecución
```bash
# Instalar dependencias
npm install

# Levantar la base de datos (PostgreSQL)
docker-compose up -d

# Iniciar la aplicación en modo desarrollo
npm run start:dev
```

---

## �️ Guía de Pruebas (Paso a Paso)

La API cuenta con **Swagger** integrado para facilitar las pruebas. Accede en: [http://localhost:3000/api](http://localhost:3000/api)

### 1. Flujo de Autenticación
1.  **Registro**: Usa `POST /auth/register` con rol `admin`.
2.  **Login**: Usa `POST /auth/login` para obtener el `access_token`.
3.  **Autorización**: Haz clic en el botón verde **Authorize** arriba a la derecha y pega tu token.

### 2. Funcionalidades Médicas (Rol ADMIN)
- **Crear**: `POST /medical-services`.
- **Modificar**: `PATCH /medical-services/{id}`.
- **Eliminar (Lógica)**: `DELETE /medical-services/{id}`.

### 3. Búsqueda y Filtrado
- **Filtrar por Fecha**: Usa `GET /medical-services` con los parámetros opcionales `startDate` y `endDate` (Formato: `YYYY-MM-DD`).
    - *Ejemplo*: `?startDate=2024-01-01&endDate=2024-01-31` filtrará solo los servicios de enero de 2024.

---

## ✅ Características Incluidas
- [x] CRUD de Autenticación (Register/Login).
- [x] Roles de acceso (ADMIN y CLIENT).
- [x] CRUD de Servicios Médicos completo.
- [x] Búsqueda por rango de fechas (Filtro).
- [x] Eliminación lógica (Soft Delete).
- [x] Validación de datos (DTOs).
- [x] Documentación interactiva con Swagger.
- [x] Entorno de base de datos con Docker.
