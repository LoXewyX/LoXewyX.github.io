# LoXewyX — Portfolio

Portfolio personal de **Luis Ruiz Caracuel**, desarrollador full-stack junior. Estética espacial de plano técnico (*blueprint*) en negro, con una escena 3D interactiva, parallax y renders propios para cada proyecto.

## Stack

- [Preact](https://preactjs.com/) + [Vite](https://vite.dev/) + TypeScript
- [Three.js](https://threejs.org/) para el sistema orbital del hero
- CSS propio con variables, grid, `clamp()` y soporte para `prefers-reduced-motion`
- Sin backend: el formulario de contacto prepara un correo con `mailto:`

## Comandos

```bash
npm install
npm run dev       # servidor de desarrollo
npm run build     # comprobación de tipos + build de producción en dist/
npm run preview   # sirve el build de producción
```

## Estructura

```text
public/
  img/                       iconos de tecnologías
  renders/                   renders SVG de los proyectos
  logo.svg, favicon.ico
scripts/
  build-assets.mjs           regenera los iconos extra y los renders SVG
src/
  app.tsx                    composición de la página, parallax y scroll reveal
  components/                Header, Hero, SpaceScene, Projects, Skills, Journey, Contact...
  data/content.ts            perfil, proyectos, stack, trayectoria y certificaciones
  styles/main.css            sistema visual y responsive
```

## Escena 3D

`src/components/SpaceScene.tsx` construye un planeta con rejilla de latitud y longitud, atmósfera, anillos orbitales, un satélite y un campo de estrellas usando geometría procedural de Three.js. Reacciona al puntero y al scroll, pausa cuando sale de pantalla y muestra una versión estática si el usuario pide menos movimiento. Si WebGL no está disponible, se muestra un fallback CSS.

## Contenido y contacto

Los datos del perfil se basan en el GitHub y el LinkedIn públicos de Luis Ruiz Caracuel. Edita `src/data/content.ts` para cambiar textos, proyectos o enlaces. El correo de contacto es `luisruizcaracuel@gmail.com`.

## Despliegue

El proyecto está pensado para publicarse en GitHub Pages en la raíz del dominio (`https://loxewyx.github.io/`). Genera `dist/` con `npm run build` y publica esa carpeta.
