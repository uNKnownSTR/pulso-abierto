# Pulso Abierto

Aplicación web desarrollada con **React, TypeScript y Vite** que permite consultar los precios de Bitcoin, Ethereum y Solana en dólares estadounidenses mediante la API pública de CoinGecko.

El proyecto fue desarrollado progresivamente durante los cuatro módulos de Programación Web, incorporando componentes reutilizables, formularios, navegación entre páginas, gestión de estado global, persistencia de datos, pruebas automatizadas y despliegue en producción.

## 1. Funcionalidades principales

- Consulta de precios de Bitcoin, Ethereum y Solana mediante CoinGecko.
- Búsqueda y filtrado de criptomonedas por nombre o símbolo.
- Formulario controlado con validación de entradas mediante Zod.
- Visualización de resultados y páginas individuales de detalle.
- Navegación mediante React Router.
- Gestión de criptomonedas favoritas con Zustand.
- Persistencia de favoritos mediante `localStorage`.
- Estados de carga, resultados, ausencia de datos y errores.
- Posibilidad de reintentar consultas fallidas.
- Interfaz adaptable a dispositivos móviles y de escritorio.

## 2. Tecnologías utilizadas

| Tecnología | Finalidad |
|---|---|
| React | Construcción de la interfaz mediante componentes |
| TypeScript | Tipado estático y mantenimiento del código |
| Vite | Servidor de desarrollo y compilación productiva |
| React Router | Navegación entre listado y páginas de detalle |
| Zustand | Administración del estado global de favoritos |
| Zustand Persist | Persistencia de favoritos en `localStorage` |
| Zod | Validación del formulario |
| Fetch API | Comunicación HTTP con CoinGecko |
| Vitest | Ejecución de pruebas automatizadas |
| Testing Library | Pruebas de comportamiento e interacción |
| ESLint | Análisis estático del código |
| Git y GitHub | Control de versiones y alojamiento del repositorio |
| Vercel | Publicación de la aplicación |

## 3. Requisitos previos

Para ejecutar Pulso Abierto localmente se necesita:

- Node.js y npm instalados.
- Un navegador web actualizado.
- Conexión a Internet para realizar consultas a CoinGecko.
- Git, si se desea clonar el repositorio.

## 4. Instalación del proyecto

Clonar el repositorio desde GitHub:

`git clone [https://github.com/uNKnownSTR/pulso-abierto]`

Acceder a la carpeta descargada:

`cd pulso-abierto`

Instalar las dependencias:

`npm install`

Si la carpeta del repositorio tiene otro nombre, utilizar ese nombre en el comando `cd`.

## 5. Ejecución en desarrollo

Iniciar el servidor de desarrollo:

`npm run dev`

Abrir la dirección indicada por Vite, normalmente:

`http://localhost:5173/`

Vite permite desarrollar la aplicación utilizando Hot Module Replacement (HMR), que actualiza los módulos modificados sin tener que recargar completamente la página durante el desarrollo.

## 6. Pruebas automatizadas

Ejecutar las pruebas mediante:

`npm run test`

El proyecto incorpora pruebas automatizadas de funcionalidades relevantes, incluyendo:

- Selección y actualización de favoritos.
- Comportamiento de componentes e interacciones.
- Estados de consulta y representación de resultados.
- Manejo de errores y reintentos.
- Respuestas simuladas del servicio HTTP.

Las pruebas del servicio utilizan respuestas simuladas para evitar depender directamente de la disponibilidad de CoinGecko.

## 7. Análisis estático del código

Ejecutar ESLint:

`npm run lint`

ESLint permite detectar problemas de código y comprobar el cumplimiento de las reglas configuradas en el proyecto.

## 8. Generación del build productivo

Ejecutar:

`npm run build`

Este comando genera la versión optimizada para producción mediante Vite.

Los archivos resultantes se almacenan en la carpeta `dist/`.

## 9. Comprobación local del build

Después de generar el build, ejecutar:

`npm run preview`

Abrir la dirección proporcionada por Vite, normalmente:

`http://localhost:4173/`

Esta comprobación permite verificar el funcionamiento de la versión compilada antes de publicarla.

## 10. Servicio HTTP y configuración

La aplicación utiliza la API pública de CoinGecko para consultar los precios de las criptomonedas en dólares estadounidenses.

Endpoint utilizado:

`https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd`

Las solicitudes HTTP se encuentran centralizadas en la capa de servicios.

La implementación actual no requiere credenciales privadas para consultar este endpoint.

En caso de utilizar variables de entorno en futuras versiones, estas deberán documentarse sin exponer claves o información sensible.

## 11. Estado global y persistencia

Los favoritos se administran mediante Zustand, utilizando un store compartido entre los componentes del listado y las páginas de detalle.

La persistencia se implementa mediante Zustand Persist y `localStorage`.

Esto permite conservar las criptomonedas seleccionadas después de recargar la aplicación.

Los estados temporales de consulta, carga y error no forman parte de los favoritos persistidos.

## 12. Refactorización y mantenibilidad — Módulo 4

### Problema identificado

Durante la revisión del proyecto se identificó código duplicado en la representación de los botones de favoritos.

Tanto `TarjetaCripto.tsx` como `DetalleCriptomoneda.tsx` contenían una implementación equivalente para marcar y desmarcar criptomonedas.

Esta duplicación dificultaba el mantenimiento, ya que cualquier modificación del botón debía realizarse en ambos archivos.

### Modificación realizada

Se creó el componente reutilizable `BotonFavorito.tsx`, que recibe mediante propiedades tipadas:

- Identificador de la criptomoneda.
- Nombre de la criptomoneda.
- Estado actual de favorito.
- Función para alternar la selección.

Los botones originales fueron sustituidos por este componente compartido.

La modificación no altera el store de Zustand, la persistencia local, el servicio HTTP ni las rutas.

### Verificación de regresiones

Después de realizar la refactorización, se comprobó que:

- Los botones continúan marcando y desmarcando favoritos.
- La selección se conserva entre el listado y las páginas de detalle.
- Los favoritos continúan persistiendo después de recargar.
- Los nombres accesibles y atributos de los botones mantienen su comportamiento.
- Las pruebas automatizadas finalizan correctamente.
- ESLint no presenta errores bloqueantes.
- El build productivo se genera correctamente.

La refactorización mejora la organización del código sin introducir nuevas funcionalidades ni modificar el comportamiento esperado de la aplicación.

## 13. Publicación en Vercel

Pulso Abierto se encuentra publicado mediante Vercel, utilizando el repositorio de GitHub como origen del código fuente.

**Repositorio de GitHub:**

[https://github.com/uNKnownSTR/pulso-abierto]

**Aplicación publicada:**

[https://pulso-abierto-sigma.vercel.app]

Configuración utilizada para la publicación:

- Framework: Vite.
- Comando de compilación: `npm run build`.
- Directorio de salida: `dist`.
- Repositorio conectado mediante GitHub.

El archivo `vercel.json` configura la reescritura necesaria para permitir el acceso directo y la recarga de rutas internas administradas por React Router.

## 14. Referencias técnicas y posibles ampliaciones

El proyecto utiliza la estructura de desarrollo proporcionada por Vite para React y TypeScript.

La plantilla de Vite contempla herramientas como:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-react), para integración de React con Vite.
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-react-swc), como alternativa de integración.
- [React Compiler](https://react.dev/learn/react-compiler/installation), como herramienta de optimización opcional.
- [ESLint](https://eslint.org/), para ampliar las reglas de análisis estático.
- [typescript-eslint](https://typescript-eslint.io/), para incorporar reglas de análisis con información de tipos.
- [eslint-plugin-react-x](https://www.npmjs.com/package/eslint-plugin-react-x), para reglas específicas de React.
- [eslint-plugin-react-dom](https://www.npmjs.com/package/eslint-plugin-react-dom), para reglas relacionadas con React DOM.

Estas referencias son recursos técnicos opcionales y no implican que todas las herramientas se encuentren instaladas o habilitadas en el proyecto.

## 15. Verificación final

**Fecha de verificación:** 30 de noviembre de 2026.

### Pruebas y compilación

- `npm run test`: pruebas automatizadas ejecutadas correctamente.
- `npm run lint`: análisis estático completado sin errores.
- `npm run build`: build productivo generado correctamente.
- `npm run preview`: versión productiva comprobada localmente.

### Validación funcional

Se verificó que:

- La aplicación carga correctamente.
- Los precios se consultan y representan mediante CoinGecko.
- La navegación entre listado y detalle funciona.
- Las rutas de detalle pueden abrirse y recargarse directamente.
- Los favoritos mantienen su selección entre vistas.
- Los favoritos se conservan después de recargar.
- El formulario valida las entradas.
- La interfaz funciona en vistas móviles y de escritorio.
- No aparecen errores bloqueantes en la consola del navegador.

### Despliegue

- Repositorio de GitHub actualizado.
- Build publicado correctamente mediante Vercel.
- URL pública accesible.
- Funcionalidades principales comprobadas en producción.

La versión publicada corresponde al cierre funcional de Pulso Abierto para el Módulo 4 de Programación Web.