# Web de Gonzalo Sánchez (Astro)

Lo que no se ve leyendo el código:

- Comprobar antes de dar algo por hecho: `bash scripts/check.sh` (estructura de recetas, fuentes y build). Corre igual en cada PR.
- Se publica sola al hacer push a `main`. Trabaja en rama y abre PR; nada a `main` sin el sí de Gonzalo.
- Las recetas nuevas no se escriben aquí ni se suben sin su sí: están en borrador aparte.
- Sin datos de pacientes en ningún ejemplo. Toda receta lleva fuentes.
- Textos en castellano de España, tuteo, pasados por la skill anti-ai-writing. Sin Osakidetza.
- La mayoría llega por móvil: antes de proponer un cambio visual, revisa iPhone SE/13 y Pixel con `astro preview` y Playwright (la web publicada no se abre desde la nube).
- Gusto de Gonzalo: franja cian de cabecera igual en todas las páginas, sin cartelones oscuros con degradado ni tarjetas genéricas de IA. Nada que delate una web hecha con IA: flechas en botones, puntos entre palabras, etiquetas en píldora o sobre el título, números donde el orden no importa, tres tarjetas en fila, bordes de color a la izquierda, brillos tras la foto ni secciones que aparecen al hacer scroll. Ni robots, lupas ni otros dibujos o pegatinas: los rechazó por «monigotes de IA». Le gustan las cifras grandes y finas (`.fila.dura`), su foto recortada junto a las preguntas (`Faq.astro`) y las animaciones que enseñan algo al pasar el ratón.
- El minificador de Astro rompe `animation-timeline` dentro de `animation`: ese CSS va en `<style is:inline>`.
