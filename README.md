# TuristApp - Tu Próxima Aventura Comienza Aquí

## Descripción del Proyecto

TuristApp es una plataforma de turismo que permite a los usuarios descubrir destinos increíbles, personalizar paquetes turísticos y reservar viajes de forma fácil y segura.

## Cómo editar este código

Hay varias formas de editar la aplicación:

**Usar tu IDE preferido**

Si quieres trabajar localmente usando tu propio IDE, clona este repositorio y haz push de los cambios.

El único requisito es tener Node.js & npm instalados - [instalar con nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Sigue estos pasos:

```sh
# Paso 1: Clona el repositorio usando la URL de Git del proyecto.
git clone <YOUR_GIT_URL>

# Paso 2: Navega al directorio del proyecto.
cd <YOUR_PROJECT_NAME>

# Paso 3: Instala las dependencias necesarias.
npm i

# Paso 4: Inicia el servidor de desarrollo con recarga automática y vista previa instantánea.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## ¿Qué tecnologías se usan en este proyecto?

Este proyecto está construido con:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- Supabase

## ¿Cómo puedo desplegar este proyecto?

Puedes desplegar este proyecto usando cualquier servicio de hosting estático como:

- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

Para desplegar:

```sh
# Construir el proyecto
npm run build

# El directorio 'dist' contiene los archivos listos para desplegar
```

## Configuración

Asegúrate de configurar las variables de entorno necesarias para Supabase y otras configuraciones en un archivo `.env` en la raíz del proyecto.
