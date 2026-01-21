# Prueba técnica Next.js – Recobro

Esta aplicación fue desarrollada como prueba técnica utilizando Next.js, con foco en arquitectura, separación de responsabilidades y criterio técnico por sobre la cantidad de funcionalidades implementadas.

La aplicación representa un sistema multi-tenant de proyectos, donde cada tenant corresponde a una organización distinta.

Los datos utilizados se encuentran mockeados, pero estructurados de forma que simulan el acceso a una base de datos real.  
Además, se incorpora una latencia artificial en los servicios para representar tiempos de respuesta y poder evaluar el comportamiento de la aplicación en escenarios más cercanos a producción.

## Decisiones técnicas clave

Se implementó una arquitectura basada en principios de Clean Architecture, con un enfoque cercano a DDD:

- La carpeta domain se organizó en subcarpetas como entities y enums, permitiendo una mejor separación de responsabilidades y facilitando la escalabilidad del modelo de dominio a futuro.

- Los datos provenientes de la capa de infraestructura se modelan como schemas, que luego son transformados a entidades de dominio mediante mappers, evitando acoplar el dominio a detalles de persistencia.

- La lógica de negocio y el acceso a datos se centralizan en services y repositories. Esta separación permite exponer la lógica tanto mediante Server Components, Server Actions o API Routes sin modificar el dominio, facilitando una futura migración a una base de datos real.

Otras decisiones relevantes:

- El tenant utiliza un UUID como identificador interno no enumerable, mientras que el slug se usa como identificador público en la URL.
- Se agregó el campo description a la entidad Project para enriquecer la vista de detalle, manteniendo los campos obligatorios indicados en los requerimientos.

## Cómo resolví el multi-tenant

El aislamiento entre tenants se garantiza a nivel de acceso a datos:

1. El tenant se obtiene a partir de la URL y se valida su existencia.
2. A partir del slug se resuelve el identificador único del tenant.
3. Todos los servicios relacionados con proyectos reciben explícitamente el tenantId como parámetro, asegurando que los datos consultados correspondan únicamente a ese tenant.

## Separación Server / Client

Se priorizó el uso de Server Components para la carga inicial de datos, aprovechando las capacidades de renderizado del lado del servidor que ofrece Next.js.

Dado que las operaciones actuales son únicamente lecturas ejecutadas al renderizar las páginas, no fue necesario el uso de Client Components.

Para escenarios más dinámicos (creación, edición o acciones del usuario), podrían utilizarse Server Actions o API Routes sin afectar la arquitectura existente.

## Qué mejoraría con más tiempo

- Incorporar un slug en la entidad project, para mejorar la UX a la hora de representar al proyecto en la URL

- Cacheo de consultas para evitar llamadas duplicadas

- Manejo de errores

## Qué conscientemente dejé fuera

- Autentificación y autorización

- Persistencia real con una base de datos

- Separación de utilidades genéricas en una carpeta como lib, ya que la lógica compartida se encuentra definida dentro de los servicios actuales.
