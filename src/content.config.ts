import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada receta es una carpeta de /recetas con index.md, prompt.txt y SKILL.md.
const recetas = defineCollection({
  loader: glob({
    pattern: '**/index.md',
    base: './recetas',
    generateId: ({ entry }) => entry.split('/').at(-2),
  }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    seccion: z.enum(['empezar', 'evidencia', 'articulos', 'escribir', 'docencia', 'salud-publica', 'agentes']),
    nivel: z.enum(['básico', 'intermedio', 'avanzado']),
    herramientas: z.array(z.string()),
    probada: z.coerce.date().optional(),
    revisada: z.coerce.date().optional(),
    proxima_revision: z.coerce.date().optional(),
    video: z.string().url().optional(),
    fuentes: z.array(z.object({ texto: z.string(), url: z.string().url() })).default([]),
  }),
});

export const collections = { recetas };
