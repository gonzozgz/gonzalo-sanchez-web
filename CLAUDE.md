# Web de Gonzalo Sánchez (Astro)

Lo que no se ve leyendo el código:

- Comprobar antes de dar algo por hecho: `bash scripts/check.sh` (estructura de recetas, fuentes y build). Corre igual en cada PR.
- Se publica sola al hacer push a `main`. Trabaja en rama y abre PR; nada a `main` sin el sí de Gonzalo.
- Las recetas nuevas no se escriben aquí ni se suben sin su sí: están en borrador aparte.
- Sin datos de pacientes en ningún ejemplo. Toda receta lleva fuentes.
- Textos en castellano de España, tuteo, pasados por la skill anti-ai-writing. Sin Osakidetza.
- La mayoría llega por móvil: antes de proponer un cambio visual, revisa iPhone SE/13 y Pixel con `astro preview` y Playwright (la web publicada no se abre desde la nube).
- Gusto de Gonzalo: franja cian de cabecera igual en todas las páginas, filas numeradas, sin cartelones oscuros con degradado ni tarjetas genéricas de IA.
- El minificador de Astro rompe `animation-timeline` dentro de `animation`: ese CSS va en `<style is:inline>`.
