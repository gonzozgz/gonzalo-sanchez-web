# Gonzalo Sánchez · IA en salud

Web personal de Gonzalo Sánchez, médico especialista en Medicina Preventiva y Salud Pública, y su **Recetario IA**: recetas gratuitas y en castellano para usar la inteligencia artificial en el trabajo sanitario, con fuentes y sin datos de pacientes.

> Herramientas de apoyo: no sustituyen el juicio clínico. Nunca metas datos identificables de pacientes en una IA.

## Cómo está organizado

- `recetas/<sección>/<receta>/`: cada receta es una carpeta con
  - `index.md`: la receta tal como se ve en la web;
  - `prompt.txt`: el texto para pegar en cualquier IA;
  - `SKILL.md`: la versión skill, en el formato abierto [Agent Skills](https://agentskills.io).
- `plantillas/receta.md`: molde para recetas nuevas.
- `src/`: la web (hecha con [Astro](https://astro.build)). El nombre de la biblioteca se cambia en `src/lib/site.ts`.

## Usar una skill

Descarga la carpeta de la receta y súbela o cópiala donde tu herramienta guarde las skills. Si tu IA no admite skills, usa `prompt.txt`.

## Avisar de un error

Abre una incidencia en este repositorio o escribe por Instagram a @gonzalosanchezpreventiva.

## Licencias

- Textos y recetas: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es) (ver `LICENSE`).
- Código de la web y skills como software: MIT (ver `LICENSE-CODE`).

## Para desarrollar

```
npm install
npm run dev      # vista local
npm run build    # genera dist/
```
