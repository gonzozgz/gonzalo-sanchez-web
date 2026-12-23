---
titulo: "El resumen dice más que los resultados"
resumen: "Cómo detectar cuándo el resumen de un ensayo vende un resultado que la variable principal no dio."
seccion: articulos
nivel: intermedio
herramientas: [ChatGPT, Gemini, Claude]
proxima_revision: 2027-06-18
fuentes:
  - texto: "Boutron I et al. Reporting and interpretation of randomized controlled trials with statistically nonsignificant results for primary outcomes. JAMA. 2010;303(20):2058-2064. doi:10.1001/jama.2010.651. PMID 20501928"
    url: https://doi.org/10.1001/jama.2010.651
  - texto: "Hopewell S et al. CONSORT for reporting randomized controlled trials in journal and conference abstracts: explanation and elaboration. PLoS Med. 2008;5(1):e20. doi:10.1371/journal.pmed.0050020. PMID 18215107"
    url: https://doi.org/10.1371/journal.pmed.0050020
---

## Para qué sirve

Para los artículos de los que solo vas a leer el resumen, que son casi todos. Y para comprobar los tuyos antes de enviarlos.

## Por qué

- De 72 ensayos cuya variable principal no alcanzó significación estadística, el 58,3 % presentaba la conclusión del resumen de forma distorsionada, y en el 18 % la distorsión estaba ya en el título (Boutron et al., 2010).
- Las formas habituales: destacar una variable secundaria que sí salió, un análisis de subgrupos, la mejoría dentro de un grupo sin comparar con el otro, o concluir que el tratamiento «es eficaz» sin más.
- CONSORT tiene una extensión para resúmenes que pide, entre otras cosas, el resultado de la variable principal de cada grupo con su tamaño de efecto y su precisión (Hopewell et al., 2008).
- Si le das a una IA solo el resumen, te resumirá el resumen con su distorsión incluida.

## Cómo hacerlo

1. Dale el **artículo completo**, no solo el resumen.
2. Pega el texto de arriba. Pide que localice la variable principal en métodos (o en el registro) y su resultado en la tabla.
3. Compara tú las dos columnas que te devuelve: qué dice el resumen y qué dice la tabla de resultados.
4. Fíjate en los verbos de la conclusión: «eficaz», «seguro», «prometedor», «tendencia a».
5. Si el resultado principal no fue significativo y la conclusión es positiva, cuéntalo así cuando lo cites.

## Ejemplo (caso inventado)

Ensayo ficticio de un suplemento para prevenir infecciones respiratorias.

| | Resumen | Texto completo |
|---|---|---|
| Variable principal | No la nombra | Episodios en 12 meses: 2,1 frente a 2,3; p = 0,41 |
| Lo que destaca | «Redujo un 30 % los días de fiebre» | Variable secundaria, una de once |
| Conclusión | «Puede ser una estrategia eficaz» | La discusión reconoce que el objetivo principal no se alcanzó |

Frase honesta: «El suplemento no redujo los episodios de infección; hubo menos días de fiebre en un análisis secundario».

## Límites

- El estudio citado analizó ensayos publicados en diciembre de 2006. La frecuencia actual puede ser distinta; el fenómeno sigue descrito.
- Detectar la distorsión no significa que el tratamiento no funcione. Significa que ese ensayo no lo demuestra.
- Sin acceso al registro o al protocolo, la IA no puede saber si la variable principal se cambió por el camino.
