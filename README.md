# RenovateConnect 🏡🔨

## Descripción General

**RenovateConnect** es una plataforma digital que conecta propietarios de viviendas con contratistas verificados para proyectos de remodelación, mantenimiento y mejora del hogar.

La aplicación permite que los propietarios publiquen proyectos y reciban múltiples propuestas de contratistas certificados, mientras que los profesionales pueden promocionar sus servicios, presentar ofertas y construir su reputación mediante reseñas y calificaciones.

La plataforma integra funcionalidades de gestión de proyectos, licitaciones, mensajería, verificación de usuarios y seguimiento de trabajos, creando un ecosistema confiable para clientes y contratistas.

---

# ✨ Características Principales

- Publicación de proyectos de remodelación
- Sistema de ofertas y cotizaciones
- Contratistas verificados
- Gestión de proyectos
- Sistema de mensajería
- Calificaciones y reseñas
- Gestión de perfiles
- Panel de usuario personalizado
- Seguimiento de proyectos
- Sistema de autenticación y permisos

---

# 👥 Tipos de Usuario

## Propietarios

Los propietarios pueden:

- Publicar proyectos
- Solicitar cotizaciones
- Comparar ofertas
- Contactar contratistas
- Gestionar proyectos activos
- Dejar reseñas y calificaciones

---

## Contratistas

Los contratistas pueden:

- Crear perfiles profesionales
- Mostrar experiencia y servicios
- Presentar ofertas para proyectos
- Comunicarse con clientes
- Obtener reseñas verificadas
- Gestionar proyectos adjudicados

---

# 🛠 Tecnologías Utilizadas

## Frontend

- React
- TypeScript
- Wouter
- TanStack Query (React Query)
- Tailwind CSS
- Radix UI
- shadcn/ui
- React Hook Form
- Zod

---

## Backend

- Node.js
- Express.js
- PostgreSQL
- Drizzle ORM
- connect-pg-simple

---

## Herramientas de Desarrollo

- Vite
- TypeScript
- ESBuild
- Drizzle Kit

---

# 🏗 Arquitectura del Sistema

## Arquitectura Frontend

- Aplicación SPA (Single Page Application)
- Routing ligero mediante Wouter
- Gestión de estado con TanStack Query
- Componentes reutilizables
- Diseño responsive
- Formularios tipados y validados

---

## Arquitectura Backend

- API REST con Express
- Gestión centralizada de errores
- Autenticación basada en sesiones
- Registro y monitoreo de solicitudes
- Persistencia de datos con PostgreSQL

---

# 🗄 Base de Datos

La plataforma utiliza PostgreSQL junto con Drizzle ORM para garantizar consistencia y tipado seguro.

### Tablas principales

- Users
- Contractors
- Projects
- Bids
- Messages
- Reviews

Relaciones configuradas mediante claves foráneas para asegurar integridad de datos.

---

# 🔐 Autenticación y Seguridad

- Gestión de sesiones mediante PostgreSQL
- Roles diferenciados por tipo de usuario
- Sistema de permisos
- Verificación de contratistas
- Validación de datos con Zod
- Protección de rutas y operaciones sensibles

---

# 📨 Sistema de Comunicación

La plataforma incluye:

- Mensajería entre clientes y contratistas
- Seguimiento de conversaciones
- Historial de interacción
- Comunicación directa relacionada con proyectos

---

# ⭐ Sistema de Reseñas

Los usuarios pueden:

- Calificar contratistas
- Compartir experiencias
- Consultar reputación profesional
- Generar confianza dentro de la plataforma

---

# 🎨 UI/UX Highlights

- Diseño moderno y profesional
- Componentes accesibles
- Navegación intuitiva
- Experiencia optimizada para dispositivos móviles
- Sistema visual consistente
- Formularios amigables para el usuario

---

# 📂 Estructura General

```bash
client/
├── components/
├── pages/
├── hooks/
├── lib/

server/
├── routes/
├── database/
├── middleware/

shared/
├── schema/
├── types/
└── validation/
```

---

# 🚀 Instalación

## Instalar dependencias

```bash
npm install
```

## Ejecutar entorno de desarrollo

```bash
npm run dev
```

## Compilar para producción

```bash
npm run build
```

---

# 🎯 Objetivos del Proyecto

- Facilitar la conexión entre propietarios y contratistas
- Digitalizar procesos de contratación
- Mejorar la transparencia en remodelaciones
- Crear un sistema confiable de reputación
- Optimizar la gestión de proyectos de construcción y mantenimiento

---

# 📚 Notas

Este repositorio forma parte de un proceso personal de aprendizaje y experimentación enfocado en:

- Desarrollo Full Stack
- Arquitectura de aplicaciones web
- Sistemas marketplace
- Gestión de usuarios y permisos
- Bases de datos relacionales
- React y TypeScript
- Diseño de plataformas digitales

Algunos repositorios relacionados pueden incluir:

- Ejercicios de práctica
- Proyectos de bootcamp
- Interfaces experimentales
- Forks y adaptaciones de aprendizaje

Todas las implementaciones, modificaciones y exploraciones técnicas fueron desarrolladas por **Alejandra Bárcena** durante su proceso de formación y experimentación tecnológica.

---

# 👩‍💻 Autor

**Alejandra Bárcena / Índigo**

Frontend Developer • UX/UI • Creative Technologist

🌐 https://delulufuture.dev
