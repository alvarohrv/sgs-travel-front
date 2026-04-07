//  📄 Documentación: SGS Project Portfolio Frontend 

# SGS Project Portfolio - Flight Management Dashboard
**Single Page Application (SPA) de Dashboard único.**

## Propósito del Proyecto
El objetivo es construir un **Dashboard de Gestión de Vuelos** de alto rendimiento y escalabilidad. El sistema permite el ciclo de vida completo de una solicitud de viaje: desde la creación del requerimiento inicial, la gestión de múltiples cotizaciones, hasta la emisión y visualización del boleto final. 

Está diseñado para integrarse con un ecosistema robusto (NestJS, Prisma, MariaDB) y demostrar habilidades en el manejo de estados complejos y arquitecturas modernas.

## 🛠️ Stack Tecnológico

* **Frontend:** [Astro](https://astro.build/) + [React](https://reactjs.org/)
* **Estilos:** CSS3 Modular (Aside, Main, Modal-Form)
* **Backend (API):** NestJS (Node.js framework)
* **Base de Datos:** MariaDB con Prisma ORM
* **Despliegue sugerido:** Entornos estáticos (SSG) para el frontend y Node.js para la API.

## 🚀 Arquitectura: Astro + React (Island Architecture)

**enfoque híbrido: Astro + React**:
* **Astro:** Actúa como el orquestador estático, manejando el Layout, el menú lateral y la estructura base. Esto garantiza una carga inicial extremadamente rápida y una estructura al proyecto.
* **React:** Maneja la interactividad compleja mediante una **"Isla de React"** centralizada. Esto permite gestionar estados complejos (como el flujo de una solicitud) sin recargar la página.

### **Patrones Implementados:**
* **Container/Presentational Pattern:** Separamos la lógica de negocio (quién pide datos a la API) de los componentes visuales (quién dibuja el botón azul o el ticket verde).
* **Lifting State Up (Elevación de Estado):** Un componente "Cerebro" (`FlujoPrincipal`) centraliza la información para que componentes hermanos (como el Modal y la Lista) puedan comunicarse sin conflictos.
* **Single Island Strategy:** Para evitar problemas de sincronización en un dashboard dinámico, se utiliza una única "Isla Madre" de React que envuelve todo el flujo operativo.

## **Reflexiones sobre la arquitectura del proyecto:**

App construida en React usando Arquitectura de Islas con Astro.

1. Separación clara de responsabilidades
La aplicación, construida con React bajo la arquitectura de islas de Astro, evidencia una clara distinción entre la estructura estática y los componentes dinámicos:
- El **esqueleto de la interfaz** (Layout, Aside, elementos estructurales) se renderiza de forma estática, garantizando eficiencia y rapidez en la entrega inicial.
- La **lógica interactiva y los datos dinámicos** (componentes con estado) se aíslan en islas que se hidratan solo cuando es necesario.
2. Enfoque proactivo en el rendimiento
Se ha priorizado el rendimiento (Lighthouse) con el uso de Astro como orquestador, incluso integrando React.
3. Los componentes de React se convierten en **islas interactivas** que se hidratan bajo demanda (`client:load`, `client:idle`, etc.), evitando bloquear la carga inicial.
4. Dado que React es por definición, una librería, Astro, actuara como meta-framework, que proporciona una estructura más ordenada.
- Obliga a **decidir qué debe ser estático y qué debe ser interactivo**.
- El resultado es una aplicación más predecible y eficiente.


### 3. El Flujo de Datos (Workflow)

El sistema opera bajo un flujo lineal de estados que se reflejan en la base de datos y la interfaz:

1.  **Captura (mediante un modal):** El usuario ingresa origen, destino y preferencias de IDA (aerolínea, rango horario).
2.  **Persistencia:** La Isla Madre realiza un `POST` a la API de NestJS y actualiza el estado local mediante una respuesta exitosa.
3.  **Gestión (Board):** Se renderiza la `Solicitud`. Dependiendo del ROL (Empleado/Admin), se permite agregar mas `Solicitudes` o sobre esa solicitud generar`Cotizaciones` .
4.  **Selección:** El usuario aprueba una `DetalleCotizacion`, lo que desencadena la lógica de emisión.
5.  **Cierre:** El componente `Boleto` valida la respuesta final y renderiza el `DetalleBoleto` con los datos de confirmación.



## 📦 Estructura del Proyecto
Esquema de Modularización (File Structure)

~~~
// Patrón Container/Presentational (Contenedor y Presentación)

src
│
├── content/            #### no sera usada (contenido estatico)
│
├── stores/              ←  Nanostores // Estado Global (Astro <-> React)
│   ├── auth.ts          # Átomos para login/user (SGS Proyct)
│   ├── modalStore.ts            # Átomos para controlar la visibilidad de modales
│   ├── currentPath.ts
│   # Realmente aun no se ha definido cuales usar o que usar
│   └── global.ts        # Para componentes en islas diferentes
│ 
├── components/     
│   │
│   ├── astro/              <-- Componentes estáticos ASTRO (si es el caso)
│   │   │
│   │   ├── Navbar.astro
│   │   └── Aside.astro
│   │   └── Layout from 
│   │   └── Dashboard
│   │   └── Aside  
│   │   └── BtnAside from 
│   │   └── Main from 
│   │   └── CabeceraMain
│   │   └── BtnBlueMain
│   │   └── BtnBlackMain
│   │   └── CardMainW100
│   │   └── CardMainTrnsp 
│   │   └── Layout from 
│   │   └── DashboardProto
│   │   └── Aside from 
│   │   └── BtnAside from 
│   │   └── Main
│   │   └── CabeceraMain
│   │   └── BtnBlueMain
│   │   └── BtnBlackMain
│   │   └── CardMainW100
│   │   └── CardMainTrnsp 
│   │
│   └──  /react/      (ISLA)
│        │
│        ├── FlujoPrincipal.tsx       <-- - LA ISLA (Único con client:load)
│        │                                - Suscrito a Nano Stores
│        │                                - Maneja el useState global (Data de API)
│        │
│        ├── fp_ui/                      ← Componentes de Presentación (Interfaces)
│        │   ├── DetalleCotizacion.tsx
│        │   ├── DetalleBoleto.tsx
│        │   ├── ModalWrapper.tsx      # Estructura base para todos los modales
│        │   ├── CardSolicitud.tsx
│        │   └── SkeletonLoading.tsx
│        │
│        ├── fp_containers/              ← Lógica de Negocio y Formularios
│        │   ├── Solicitud.tsx        # Lógica de renderizado de la entidad
│        │   ├── FormSolicitud.tsx    # Formulario creación (Empleado)
│        │   ├── FormCotizacion.tsx   # Formulario generar/editar (Admin)
│        │   ├── FormBoleto.tsx       # Formulario emisión/ajuste (Admin)
│        │   ├── ListaCotizaciones.tsx
│        │   └── Boleto.tsx           # Lógica de validación de ticket
│        │
│        ├── hooks/                   ← Lógica reutilizable
│        │    └── useVuelos.ts       # Maneja el loading, error y llama al service
│        │                     # Usan los services y manejan el estado (loading, error, data) 
│        │   
│        └── services/
│              └── vuelos.service.ts  # Funciones puras: getVuelos(), postSolicitud()
│                                 # para los fetch (GET/POST/PATCH)
│  
├── pages/
│   ├── index.astro          ← Página Astro # Punto de entrada único SPA (dashboard)
│   ├── login.astro          ← Página Astro # Punto de entrada único del login
│   └── solicitud/[id].astro     (No implementado de momento)
│
├── layouts/
│   └── Layout-board.astro       # Skeleton estático (Aside, Nav) y CSS global (<style>).
│
├── styles/
│   └── global.css                 # Estilos globales (tipografías, resets, variables) (convencion)
│
├── assets/                      ←  
│   ├── /common             <-- Logo de la empresa, favicons, texturas globales
│   ├── /icons              <-- SVGs manuales o iconos de aviones, maletas, etc
│   └── img/                <-- Imágenes específicas del proyecto (backgrounds, ilustraciones, etc)
│
└── utils/                       ← helpers sin API 
    └── formatters.ts            # Formateo de fechas y moneda ($)


# Skeleton estático y recursos globales.

# Ubicacion de Public
├── src/  ...
├── public/                      ← Recursos estáticos
│   ├── js/                      # Scripts legacy o librerias (menú burger)
│   ├── fonts/                     # Hojas de estilo modulares
│   ├── favicon.ico
│   └── img/                     # Favicon e iconos 

---

// con flujo de "Estado Ascendente" (Lifting State Up)
~~~



## 🔄 Flujo Operativo y Patrones

El sistema emplea el patrón **Lifting State Up**, centralizando el estado (JSON) proveniente de la API en el componente raíz `FlujoPrincipal`. Desde aquí, la información se distribuye de forma reactiva hacia los componentes hijos, asegurando la sincronización de toda la interfaz.

**1. Solicitud (Entidad Raíz)**
* **Gestión de Datos:** Captura la información inicial (Origen, Destino, Preferencias de IDA) mediante un formulario modal reactivo.
* **Ciclo de Vida:** Refleja diferentes estados dinámicos (pendiente, revisado, novedad, etc.) según el avance del proceso.
* **Reactividad:** Es el componente principal afectado por los cambios de estado en sus entidades hijas (Cotizaciones y Boletos).
* **Control de Acceso:** Presenta una visualización dinámica de opciones ajustada según el **ROL** del usuario (Administrador o Empleado).

**2. Cotización (Componente Embebido)**
* **Herencia y Edición:** Se inicializa con los datos de la Solicitud, permitiendo su edición y la inclusión de información específica de la oferta (precios, aerolíneas fianl, etc).
* **Impacto de Estado:** Posee un ciclo de vida propio (cargada, seleccionada, anulada), cuyos cambios notifican y actualizan directamente el estado de la Solicitud padre.
* **Interdependencia:** Es susceptible a cambios de estado originados en la entidad Boleto (por ejemplo, si una emisión exitosa).
* **Interfaz:** Muestra herramientas de gestión diferenciadas según el **ROL** asignado.

**3. Boleto (Entidad de Cierre)**
* **Finalización:** Actúa como la fase de cierre donde se valida la emisión y se genera el detalle técnico final del ticket.
* **Estructura:** Se carga con la información de la Cotización aprobada, permitiendo ajustes finales y la adición de datos propios de la emisión (numero de reserva, números de ticket).
* **Sincronización:** Refleja estados críticos (emitido, rechazado, conforme) que actúan como el disparador para el cierre exitoso de la Solicitud original o estados inter-relacionados.
* **Visualización:** Garantiza que el detalle del boleto sea accesible y coherente con los permisos del **ROL** del usuario.


### Jerarquía de Componentes y Propagación (Props)
Dado que no usamos un `Provider` global (para no sobrecargar Astro), utilizamos la **Inyección de Dependencias vía Props**.
* **El Formulario de Solicitud:** Es el único disparador externo (modal) que inicia el proceso.
* **La Gestión de Cotización/Boleto:** Ocurre directamente sobre la superficie de la Solicitud. El usuario "baja" niveles de detalle sin perder el contexto de qué vuelo está gestionando.
* **Nivel 1 (Solicitud):** Recibe el objeto completo. Renderiza su cabecera y el contenedor de hijos. 
 **Zona de Expansión:** Debajo de los datos principales, la Solicitud actúa como un *canvas* donde se inyecta la lista de **Cotizaciones**.
* **Nivel 2 (Cotización):** Se renderiza dentro de Solicitud. Recibe solo la parte del JSON que le corresponde y funciones para notificar cambios.
* **Estado Activo:** Cuando el administrador selecciona o aprueba una Cotización, esta resalta visualmente (por ejemplo, con un borde azul eléctrico) y se convierte en el nuevo contenedor activo.
* **Nivel 3 (Boleto):** Se renderiza dentro de Cotización. Si el estado de la cotización es "Seleccionada", el componente Boleto se "monta" y muestra los datos de emisión.
* **Anidación Inferior:** Al ser seleccionada, la Cotización expande su propio cuerpo para revelar el componente **Boleto**.


### 5. Estrategia de Despliegue para servicio Frontend (Infraestructura)
Dado que el proyecto frontend se alojará en un **entorno compartido**, se optó por una estrategia de **Generación Estática (SSG)**:
* **Astro** genera el HTML/CSS base al compilar.
* **React** se hidrata en el cliente para realizar llamadas dinámicas a la API (NestJS) desde el navegador del usuario.


## ⚙️ Comandos, Instalación y Uso 🧞

1.  Clonar el repositorio.
2.  Instalar dependencias:
    ```bash
    npm install
    #Installs dependencies    
    ```
3.  Iniciar entorno de desarrollo:
    ```bash
    npm run dev
    #Starts local dev server at `localhost:4321`
    ```
4.  Para producción (Generación Estática):
    ```bash
    npm run build
    #Build your production site to `./dist/`  
    ```
5. otros
    ```bash
    npm run preview
    #Preview your build locally, before deploying
    npm run astro
    #Run CLI commands like `astro add`, `astro check`
    npm run astro -- --help`
    #Get help using the Astro CLI  
    ```

## 👤 Autor
**Alvaro Ruiz**
* Backend Developer & Systems Professional.
* Estudiante de Análisis y Desarrollo de Software (ADSO) - SENA.
