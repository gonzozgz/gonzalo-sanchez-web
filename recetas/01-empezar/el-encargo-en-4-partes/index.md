---
titulo: El encargo en 4 partes
resumen: Contexto, tarea, resultado y cómo lo vas a comprobar. La plantilla que sustituye a los trucos de prompt que ya no funcionan.
seccion: empezar
nivel: básico
herramientas: [ChatGPT, Gemini, Claude]
fuentes:
  - texto: "Meincke L et al. Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting. Wharton, 2025. arXiv:2506.07142"
    url: https://arxiv.org/abs/2506.07142
  - texto: "Meincke L et al. Prompting Science Report 3: I'll pay you or I'll kill you, but will you care? Wharton, 2025. arXiv:2508.00614"
    url: https://arxiv.org/abs/2508.00614
  - texto: "Nori H et al. From Medprompt to o1: Exploration of Run-Time Strategies for Medical Challenge Problems and Beyond. Microsoft, 2024. arXiv:2411.03590"
    url: https://arxiv.org/abs/2411.03590
---

## Para qué sirve

Para cualquier cosa que le pidas a una IA en el trabajo: un resumen, un correo, una tabla, material para una clase. Es la base del resto de recetas y es lo que hace el [laboratorio](../../laboratorio/).

## Las 4 partes - wow

1. **Contexto.** Para quién es, qué sabe ya y qué tienes delante. Es lo que más cambia la respuesta.
2. **Tarea.** Qué quieres, en una frase y con un verbo claro.
3. **Resultado y formato.** Extensión, estructura, tono, idioma.
4. **Cómo lo vas a comprobar.** Qué tiene que traer para que puedas revisarlo: fuentes con enlace, la frase literal de donde sale cada cifra, lo que no sabe seguro.

## Trucos que ya no hacen falta

- **«Piensa paso a paso».** En los modelos que ya razonan solos apenas mejora el resultado y tarda más (Meincke et al., 2025).
- **Amenazar o prometer una propina.** Probado: sin efecto (Meincke et al., 2025).
- **Dar ejemplos antes de preguntar.** En exámenes médicos de referencia, un modelo que razona rindió peor con ejemplos previos que sin ellos (Nori et al., 2024).
- **«Actúa como médico experto».** Cambia poco. Contarle el caso cambia mucho más.

## Ejemplo (caso inventado)

> **Contexto:** soy médica de familia y doy una charla de 20 minutos a pacientes mayores de 65 años sin formación sanitaria.
> **Tarea:** explica por qué se recomienda vacunarse de la gripe cada año.
> **Resultado:** 5 ideas clave, frases de menos de 15 palabras, sin tecnicismos.
> **Comprobación:** cada dato con su fuente oficial y el enlace; dime qué no sabes con seguridad.

## Límites

- Una buena plantilla no evita errores: la parte 4 existe para que los encuentres tú.
- Los estudios citados miden modelos concretos en fechas concretas; con modelos nuevos los resultados pueden cambiar.
