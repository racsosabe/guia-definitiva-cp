# Track IOI

Para escolares que quieren llegar a la **OPI** y, de ahí, a la **OII** y la **IOI**.

## Para quién es

- Estudiantes de colegio (la OPI pide tener como máximo 20 años en la fecha de la convocatoria).
- Personas que empiezan de cero y personas que ya programan pero nunca compitieron.

## Cómo se diferencia del ICPC

| IOI / OPI | Qué significa para tu entrenamiento |
|---|---|
| **Individual** | Entrenas solo y puedes avanzar a tu ritmo |
| **Puntaje parcial por subtareas** | Aprende a conseguir puntos con soluciones lentas antes de la solución completa |
| **Pocos problemas, mucho tiempo** | Piensa más cada problema: son 3 a 6 problemas en 4 o 5 horas |
| **C++ en la Fase 2** | Domina C++ desde el inicio |
| **Sílabo oficial de la IOI** | Existe una lista de temas, y esta ruta se basa en ella: mira la [cobertura](silabo.md) |

## Ruta

| Nivel | Meta | Duración orientativa |
|---|---|---|
| [0 · Fundamentos](nivel-0/index.md) | C++ cómodo, complejidad, primeros problemas | 1–2 meses |
| [1 · Temas básicos](nivel-1/index.md) | Ordenamiento, búsqueda binaria, prefijos, voraz, *heaps*, enteros grandes | 2–3 meses |
| [2 · Temas intermedios](nivel-2/index.md) | BFS/DFS, caminos mínimos, DSU, árboles, DP clásica, Euler | 3–4 meses |
| [3 · Temas avanzados](nivel-3/index.md) | Estructuras de datos, árboles avanzados, flujo, juegos, geometría | continuo |

Cada nivel es una sección del menú con **una página por tema**. En la página del nivel está la lista de temas en orden y los criterios para pasar al siguiente. Todos los temas están también en el [catálogo](../temas.md).

!!! note "Duraciones"
    Son orientativas, para quien dedica unas 6 a 8 horas por semana. Si te toma el doble, está bien. Lo que importa es completar la lista de cada nivel.

## El sílabo de la IOI

Este track se basa en el **sílabo oficial de la IOI** (versión 2025, vigente hasta 2027), que es también la referencia que recomienda la OPI. El sílabo reparte los temas en categorías; la más importante para ti es **"incluido, no para el enunciado"**: el problema no te dirá qué técnica usar, pero sí hará falta conocerla.

| Área del sílabo | Dónde se cubre |
|---|---|
| Fundamentos de programación (PF) | [Nivel 0](nivel-0/index.md) |
| Complejidad y estrategias: voraz, divide y vencerás, DP (AL1, AL2) | [Niveles 0 a 3](silabo.md#algoritmos) |
| Búsqueda, ordenamiento y estructuras básicas (AL3) | [Nivel 1](nivel-1/index.md) |
| Grafos, árboles y conteo (DS4, DS5, AL3a) | [Nivel 2](nivel-2/index.md) |
| Estructuras avanzadas, flujo, geometría (AL3b, AL10) | [Nivel 3](nivel-3/index.md) |

La página de [**cobertura del sílabo**](silabo.md) lista cada código del sílabo con la página que lo enseña, y los temas que **no** se enseñan porque el sílabo los excluye (división modular, KMP y *hashing*, tablas hash, flujo de costo mínimo…). Esos están en el [track ICPC](../icpc/index.md) por si te sirven.

## Calendario anual sugerido

1. **Antes de la convocatoria**: llegar al menos al nivel 1.
2. **Un mes antes de la Fase 1**: hacer ediciones anteriores de la OPI como *virtual contest* (los enlaces están en su [página de preparación](https://opi.utec.edu.pe/competencias/opi/preparate)).
3. **Entre Fase 1 y Fase 2**: reforzar C++ (Fase 2 es solo C++) y resolver la Fase 2 de años anteriores.
4. **Después de la OPI**: tanto si pasaste como si no, vuelve a entrenar por temas y revisa cada problema que fallaste.

## Estrategia de subtareas

En la OPI los problemas dan puntaje parcial. Para cada problema:

1. Lee **todas** las subtareas antes de escribir código.
2. Escribe primero la solución más simple (fuerza bruta): suele dar los primeros puntos.
3. Pasa a la siguiente subtarea mejorando la solución.
4. Si no sale la solución completa, deja las subtareas que ya pasan funcionando.

!!! tip "Una solución lenta que pasa vale más que una rápida que no compila"
    Envía siempre la mejor versión que funcione y mejórala después.
