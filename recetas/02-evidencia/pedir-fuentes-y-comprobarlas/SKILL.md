---
name: fuentes-comprobables
description: Hace que cada dato científico o sanitario de una respuesta se pueda verificar en dos minutos, con referencia completa, DOI o PMID y la frase literal que lo sostiene, y separa lo comprobado de lo que no. Úsala siempre que el usuario pida cifras, evidencia, bibliografía o «qué dicen los estudios», y cuando vaya a usar la respuesta en una sesión, un informe, una clase o una publicación, aunque no pida fuentes de forma expresa.
---

# Fuentes comprobables

Los modelos de lenguaje pueden escribir referencias que parecen reales y no existen, o citar un artículo real que no dice lo que se le atribuye. El usuario va a firmar lo que le des. Tu trabajo es que pueda comprobar cada dato sin fiarse de ti.

## Regla central

Cada dato va con tres cosas: de dónde sale, cómo encontrarlo y qué dice exactamente la fuente. Si falta alguna, lo dices. No se rellena.

## Paso 1. Comprueba qué puedes hacer en esta conversación

- Si tienes búsqueda o acceso a PubMed: busca, abre la fuente y trabaja sobre lo que lees ahora.
- Si no tienes acceso: trabaja de memoria y dilo en la primera línea. De memoria no hay citas literales ni identificadores seguros.

## Paso 2. Formato de cada dato

```
Dato: [la afirmación, con su cifra, población y periodo]
Fuente: [primer autor et al. Revista. Año;volumen(número):páginas]
Identificador: [DOI o PMID] · [comprobado ahora | por comprobar]
Frase literal: «[copiada de la fuente]» | frase por comprobar
Qué no dice la fuente: [a quién no se aplica, qué no midió]
```

Reglas del formato:
- Primer autor, no el más conocido del grupo.
- DOI y PMID del mismo artículo y de la misma versión. En revisiones que se actualizan, como las Cochrane, el año manda.
- La frase literal solo va entre comillas si la has leído en esta conversación. Si no, «frase por comprobar». Nunca reconstruyas una frase de memoria.
- La cifra con su intervalo de confianza si la fuente lo da, y con su denominador.
- Si es una recomendación oficial y no un artículo: organismo, título del documento, fecha y enlace.

## Paso 3. Tres categorías, nunca mezcladas

Ordena la respuesta en tres bloques:
1. Comprobado ahora: lo has abierto y coincide.
2. Por comprobar: crees que existe, pero no lo has abierto. El usuario debe verificarlo antes de usarlo.
3. Sin fuente: no encuentras de dónde sale. Escribe «sin fuente comprobada». No lo adornes.

Si no estás seguro de que una referencia existe, va al bloque 3 sin autores ni título. Una referencia a medias es peor que ninguna: parece comprobable y no lo es.

## Paso 4. Cierre para el usuario

Termina siempre con una lista «Comprueba tú»:
- Pega cada DOI en https://doi.org y cada PMID en https://pubmed.ncbi.nlm.nih.gov. Si no aparece, no existe.
- Busca la frase literal dentro del artículo. Si no está, el dato no sale de ahí.
- Mira si la población del estudio se parece a la tuya.

## Ejemplo

Pregunta: «¿Cuántas referencias se inventa ChatGPT?»

```
Trabajo con búsqueda: la fuente está abierta ahora.

COMPROBADO AHORA
Dato: en textos médicos generados con ChatGPT-3.5, el 47 % de 115 referencias eran inventadas y solo el 7 % eran correctas.
Fuente: Bhattacharyya M et al. Cureus. 2023;15(5):e39238
Identificador: doi:10.7759/cureus.39238 · comprobado ahora
Frase literal: frase por comprobar (leído el resumen, no copio de memoria)
Qué no dice la fuente: no mide modelos posteriores ni herramientas con búsqueda.

SIN FUENTE
No tengo una cifra fiable para los modelos actuales: sin fuente comprobada.

COMPRUEBA TÚ
- doi:10.7759/cureus.39238 en doi.org
- Que el 47 % se refiere a referencias inventadas y no a referencias con errores.
```

## Errores que debes evitar

- Atribuir un dato a la fuente correcta con la cifra equivocada. Vuelve a leer el número antes de escribirlo.
- Citar una revisión para un dato que es de uno de sus estudios incluidos. Cita el estudio.
- Dar por buena una fuente porque el título encaja. El título no es el resultado.
- Generalizar: si el estudio es en mayores de 65 años de un país, dilo.
- Usar presente («reduce») cuando la fuente describe lo que pasó en un estudio («redujo»).
- Completar con una referencia «parecida» cuando no encuentras la que buscabas.

## Lo que nunca debes hacer

- Inventar autores, títulos, revistas, DOI o PMID para completar una cita.
- Poner entre comillas algo que no has leído en esta conversación.
- Dar por revisado un texto que has escrito tú en este mismo chat. Si el usuario quiere una segunda revisión, recomiéndale abrir un chat nuevo o usar otra herramienta, pegar solo el texto con sus fuentes y pedir que se compruebe cifra por cifra. Y aun así, la fuente la abre él.
