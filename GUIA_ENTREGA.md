# Documentación Técnica: API de Servicios Médicos

Este documento detalla la arquitectura, decisiones de diseño y el paso a paso para la verificación de la API desarrollada para la prueba técnica.

---

## 1. Descripción General del Proyecto

Se ha desarrollado una API REST profesional utilizando el framework **NestJS**, diseñada para gestionar servicios médicos y la autenticación de usuarios con control de acceso basado en roles (RBAC).

### Arquitectura Utilizada
Se implementó una **Arquitectura Modular**, propia de NestJS, que permite una separación clara de responsabilidades:
-   **Modules**: Organizan el código en dominios lógicos (`Auth`, `Users`, `MedicalServices`).
-   **Controllers**: Manejan las peticiones HTTP y la definición de los endpoints (Swagger).
-   **Services**: Contienen la lógica de negocio pura y la interacción con los repositorios.
-   **Entities**: Representan el modelado de datos y su relación con la base de datos PostgreSQL mediante TypeORM.
-   **DTOs (Data Transfer Objects)**: Aseguran la integridad de los datos de entrada mediante validación estricta (`class-validator`).

### Estrategia de Autenticación y Autorización
Se implementó **JWT (JSON Web Tokens)** junto con la librería **Passport**.
-   **Justificación**: JWT es el estándar de la industria para APIs REST tradicionales por ser *stateless* (sin estado), escalable y seguro.
-   **Control de Roles**: Se diseñó un guardián personalizado (`RolesGuard`) y un decorador (`@Roles`) para restringir acciones críticas (Crear, Editar, Borrar) exclusivamente al rol `ADMIN`.

---

## 2. Modelado de Datos

El sistema utiliza dos entidades principales en PostgreSQL:

### Entidad: `User`
| Campo | Tipo | Notas |
| :--- | :--- | :--- |
| `id` | UUID | Clave primaria generada automáticamente. |
| `username` | String | Único, utilizado para el login. |
| `password` | String | Almacenado de forma segura mediante **bcrypt**. |
| `role` | Enum | Valores: `admin`, `client`. |

### Entidad: `MedicalService`
| Campo | Tipo | Notas |
| :--- | :--- | :--- |
| `id` | UUID | Identificador único. |
| `name` | String | Nombre del servicio médico. |
| `cost` | Decimal | Costo del servicio. |
| `availableDate` | Date | Fecha de disponibilidad para filtrado. |
| `deletedAt` | Date | Columna para **Eliminación Lógica (Soft Delete)**. |

---

## 3. Guía Paso a Paso para Pruebas (Manual de Uso)

### Requisitos Previos
1. Tener **Docker Desktop** iniciado.
2. Ejecutar `docker-compose up -d` para levantar la base de datos.
3. Configurar el archivo `.env` (crearlo a partir de `.env.example`).
4. Iniciar la app con `npm run start:dev`.
4. Acceder al Centro de Pruebas: [http://localhost:3000/api](http://localhost:3000/api)

### Flujo de Prueba Sugerido

#### A. Autenticación y Sesión
1.  **Registro de ADMIN**:
    -   Endpoint: `POST /auth/register`
    -   Body: `{"username": "admin1", "password": "123", "role": "admin"}`
2.  **Login**:
    -   Endpoint: `POST /auth/login`
    -   Acción: Copia el `access_token` recibido.
3.  **Autorización**:
    -   Haz clic en el botón verde **Authorize** arriba a la derecha y pega el token.

#### B. CRUD de Servicios Médicos (Solo ADMIN)
1.  **Crear Servicio**:
    -   Endpoint: `POST /medical-services`
    -   Body: `{"name": "Ecografía", "description": "Abdominal", "cost": 100, "duration": "20min", "availableDate": "2024-10-25"}`
2.  **Modificar**:
    -   Endpoint: `PATCH /medical-services/{id}`
    -   Acción: Cambia el costo o descripción enviando solo el campo deseado.
3.  **Eliminación Lógica**:
    -   Endpoint: `DELETE /medical-services/{id}`
    -   Verificación: Al realizar un `GET`, el servicio ya no aparecerá, aunque sigue en la DB con su fecha de borrado marcada.

#### C. Búsqueda y Filtrado (Cualquier usuario autenticado)
1.  **Búsqueda por Rango de Fechas**:
    -   Endpoint: `GET /medical-services`
    -   Parámetros: Usa `startDate` y `endDate` (Ej: `2024-10-01` a `2024-10-31`).
    -   Resultado: Solo se mostrarán servicios programados para ese periodo.

---

## 4. Buenas Prácticas Aplicadas
-   **Validación de Datos**: Uso de `ValidationPipe` global para evitar datos basura.
-   **Seguridad**: Hashing de contraseñas y protección de rutas mediante Guards.
-   **Manejo de Errores**: Uso de excepciones integradas de NestJS (`UnauthorizedException`, `NotFoundException`).
-   **Documentación Viva**: Swagger configurado para que la documentación sea el mismo entorno de pruebas.
