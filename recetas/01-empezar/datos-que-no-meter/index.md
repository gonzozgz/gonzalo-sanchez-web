---
titulo: Qué datos de pacientes no meter nunca en una IA
resumen: La regla antes de pegar cualquier texto clínico en ChatGPT, Gemini o Claude, y cómo trabajar con casos inventados.
seccion: empezar
nivel: básico
herramientas: [ChatGPT, Gemini, Claude]
fuentes:
  - texto: "Reglamento (UE) 2016/679 (RGPD), artículos 4 y 9 y considerando 26. EUR-Lex."
    url: https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32016R0679
---

## Para qué sirve

Para tener clara una regla antes de usar cualquier IA en el trabajo: **lo que pegas en un chat sale de tu ordenador** y llega a los servidores de otra empresa. Si es un dato de salud de un paciente identificable, no debería estar ahí.

## Por qué

- Los datos de salud son una **categoría especial** en el RGPD (artículo 9): su tratamiento está prohibido salvo excepciones concretas.
- Quitar el nombre no basta. Un dato **seudonimizado** (sin nombre, pero que se puede volver a ligar a la persona) sigue siendo un dato personal (considerando 26 del RGPD).
- Una combinación rara también identifica: una enfermedad poco frecuente, la edad y un pueblo pequeño pueden señalar a una sola persona.

## Lo que nunca entra en el chat

1. Nombre, apellidos o iniciales.
2. DNI, NIE, número de tarjeta sanitaria o de historia clínica.
3. Fecha de nacimiento completa y fechas exactas de ingreso, alta o consulta.
4. Dirección, teléfono, correo o centro de trabajo.
5. Fotos, imágenes clínicas o capturas de pantalla de la historia.
6. Combinaciones raras que permitan reconocer a alguien.

## Cómo trabajar entonces

- **Inventa el caso desde cero** con el texto de arriba: le das un perfil general (edad aproximada, problema, contexto) y la IA te devuelve un caso ficticio con el que practicar o preparar material.
- Pregunta por **el problema, no por el paciente**: «¿qué pauta recomienda el calendario para un adulto de 70 años con EPOC?» en vez de pegar su informe.
- Si tu centro te da una herramienta de IA con contrato propio, sigue su norma de uso y, si dudas, pregunta a tu delegado de protección de datos.

## Límites

- La versión skill avisa si ve identificadores, pero **cuando la IA los lee, ya los has enviado**. La skill sirve para crear el hábito, no para arreglar un despiste.
- Esta receta no es asesoría legal: resume la norma general. La política de tu centro manda.
