# Rebobinar: Cintas de Pesadilla — Sitio oficial

Sitio oficial del juego 2D de terror psicológico y supervivencia **Rebobinar: Cintas de Pesadilla**.

**URL pública:** https://juanmarc123.github.io/rebobinar-cintas-de-pesadilla/

## Contenido

- Juego WebGL jugable, cargado bajo demanda en la sección «Jugar».
- Tráiler oficial embebido (32 s) con capítulos y subtítulos descriptivos.
- Documento de diseño (GDD) en PDF, 8 páginas, descargable.
- Versión para Windows (se publicará en GitHub Releases cuando esté compilada).
- Controles, objetivos por cinta, historia, cartas y galería de fotogramas.

## Stack

- Vite 7 + React 19 + TypeScript.
- CSS propio con estética VHS/CRT basada en los recursos del juego.
- GitHub Pages desplegado mediante GitHub Actions.

## Desarrollo local

```bash
npm install
npm run dev
```

El juego web se sirve desde `public/game/`. Para probarlo en local, coloca el build de Unity en `public/game/Build/`; el `index.html` del cargador ya está incluido y estilizado.

Para probar la versión de producción:

```bash
npm run build
npm run preview
```

## Despliegue

El build WebGL no se guarda en el repositorio. Se publica como asset del release `webgl-v1.0` y el workflow `.github/workflows/deploy.yml` lo descarga y lo descomprime en `public/game/` antes de compilar el sitio.

## Documentos y medios

- GDD: `public/docs/GDD_Rebobinar_v1.0.pdf`
- Tráiler: `public/media/trailer.mp4`
- Intro: `public/media/intro.mp4`

## Créditos

Desarrollado por el Equipo de Desarrollo. Todos los derechos reservados.
