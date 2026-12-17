# Cobertura del sílabo de la IOI

El Track IOI de esta guía sigue el **sílabo oficial de la IOI**. Esta página muestra qué parte del sílabo cubre cada tema de la guía, qué falta por escribir y qué queda fuera a propósito.

!!! info "Versión del sílabo"
    La versión vigente es la de **2025**, que según el propio documento se mantiene sin cambios para 2026 y 2027. Podemos leerla en la [página oficial de la IOI](https://ioinformatics.org/page/syllabus/12) o en la [versión mantenida por la comunidad](https://algo.sk/ioi-syllabus/), que incluye el PDF y el código fuente.

!!! warning "El sílabo no es vinculante"
    El sílabo describe lo que se espera que aparezca, pero el comité científico de la IOI puede aceptar un problema que no lo cumpla del todo. Usémoslo como mapa, no como garantía. La OPI y la OII tampoco están obligadas a seguirlo al pie de la letra.

## Las seis categorías del sílabo

Cada tema del sílabo tiene una etiqueta que dice **cuánto se espera de nosotros**:

| Categoría | Qué significa |
|---|---|
| **Incluido, sin límite** | Se puede usar sin restricción en el enunciado y en la solución |
| **Incluido, por definir** | Está incluido, pero el alcance exacto lo decide cada comité |
| **Incluido, no para el enunciado** | No aparece en el enunciado, pero **puede hacer falta para resolver el problema**. Es la categoría principal de preparación |
| **Fuera de foco** | No se espera, y casi nunca aparece |
| **Excluido, abierto a discusión** | Casi no aparece |
| **Excluido** | No aparecerá |

Esta guía cubre todo lo **incluido** y, en las páginas propias del [track ICPC](../icpc/index.md), algunos temas excluidos que sí nos serán útiles para el ICPC o Codeforces. Cada página de tema muestra en su cabecera el código del sílabo que cubre.

## Cobertura por área

### Matemática

| Código | Área | Dónde se cubre |
|---|---|---|
| NG | Aritmética básica, divisibilidad, primos | [Aritmética modular](nivel-2/modular.md), [Divisibilidad, MCD y criba](nivel-2/divisibilidad.md) |
| NG / AL10 | Geometría plana con enteros | [Geometría computacional básica](nivel-3/geometria.md) |
| DS1 | Funciones, relaciones y conjuntos | [Matemática discreta básica](../empezar/matematica-discreta.md) |
| DS2 | Lógica básica | [Matemática discreta básica](../empezar/matematica-discreta.md) |
| DS3 | Técnicas de demostración (inducción) | [Demostraciones](../empezar/demostraciones.md) |
| DS4 | Conteo: factoriales, binomiales, Pascal, inclusión-exclusión | [Conteo básico](nivel-2/conteo.md), [Matemática discreta básica](../empezar/matematica-discreta.md) |
| DS5 | Grafos y árboles | [Grafos: recorridos](nivel-2/grafos-recorridos.md), [Árboles](nivel-2/arboles.md), [Centroides](nivel-3/centroides.md), [Euler](nivel-2/euler.md), [Orden topológico](nivel-2/orden-topologico.md), [Conectividad](nivel-3/conectividad.md), [LCA](nivel-3/arboles-lca.md) |
| DS6 | Probabilidad discreta | Fuera de foco; una introducción en [Matemática discreta básica](../empezar/matematica-discreta.md) |

### Fundamentos de programación

| Código | Área | Dónde se cubre |
|---|---|---|
| PF1 | Sintaxis, variables, entrada y salida, control, funciones | [Introducción a C++](../empezar/cpp-intro.md), [Entrada y salida](nivel-0/entrada-salida.md), [Tipos de datos](nivel-0/tipos-datos.md), [Condicionales y bucles](nivel-0/control.md) |
| PF2 | Estrategias de resolución, corrección y depuración | Repartido por los temas, y [Demostraciones](../empezar/demostraciones.md); [Pruebas y depuración](nivel-0/pruebas-depuracion.md) |
| PF3 | Estructuras fundamentales: arreglos, strings, listas, punteros | [Arreglos y strings](nivel-0/arreglos-strings.md), [STL esencial](nivel-0/stl-esencial.md), [Listas enlazadas](nivel-1/listas-enlazadas.md) |
| PF4 | Recursión, divide y vencerás, *backtracking* | [Funciones y recursión](nivel-0/recursion.md), [Divide y vencerás](nivel-1/divide-y-venceras.md), [Fuerza bruta y *backtracking*](nivel-1/fuerza-bruta.md) |
| PF5 | Problemas reactivos (interactivos) | [Formatos de la IOI](nivel-3/formatos-ioi.md) |

### Algoritmos

| Código | Área | Dónde se cubre |
|---|---|---|
| AL1 | Complejidad y notación $O$ | [Complejidad](nivel-0/complejidad.md) (práctica), [Análisis de complejidad](../empezar/analisis-complejidad.md) (teoría completa) |
| AL2 | Estrategias: fuerza bruta, voraz, divide y vencerás, *backtracking*, DP | [Fuerza bruta](nivel-1/fuerza-bruta.md), [Voraz](nivel-1/voraz.md), [Divide y vencerás](nivel-1/divide-y-venceras.md), [Introducción a DP](nivel-2/dp-intro.md), [DP clásica](nivel-2/dp-clasica.md), [DP con máscaras](nivel-3/dp-bitmask.md) |
| AL3a | Enteros: Euclides, criba, factorización, potencia rápida | [Divisibilidad](nivel-2/divisibilidad.md), [Aritmética modular](nivel-2/modular.md) |
| AL3a | Aritmética de precisión arbitraria: sumar, restar y multiplicar | [Enteros grandes y otras bases](nivel-1/enteros-grandes.md) |
| AL3a | Búsqueda y ordenamiento: binaria, *quicksort*, *quickselect*, *merge sort*, *heap sort* | [Búsqueda binaria](nivel-1/busqueda-binaria.md), [Ordenamiento](nivel-1/ordenamiento.md) (incluye *heap sort* y conteo), [Divide y vencerás](nivel-1/divide-y-venceras.md) |
| AL3a | Recorridos, componentes, caminos mínimos, grafos bipartitos | [Recorridos y bipartitos](nivel-2/grafos-recorridos.md), [Cuadrículas](nivel-2/grafos-cuadriculas.md), [Dijkstra](nivel-2/dijkstra.md), [Bellman-Ford y Floyd-Warshall](nivel-2/bellman-ford-floyd.md) |
| AL3a | Árbol de expansión mínima | [Árbol de expansión mínima](nivel-2/mst.md) |
| AL3a | Emparejamiento bipartito y flujo máximo | [Flujo máximo y emparejamiento](nivel-3/flujo-matching.md) |
| AL3a | Biconectividad y componentes fuertes | [Conectividad](nivel-3/conectividad.md) |
| AL3a | Caminos y ciclos eulerianos | [Caminos y ciclos de Euler](nivel-2/euler.md) |
| AL3a | Teoría de juegos básica (minimax) | [Juegos y *minimax*](nivel-3/juegos.md) |
| AL3b | Pilas, colas, *heaps* | [Pilas, colas y *heaps*](nivel-1/pilas-colas-heaps.md) |
| AL3b | Union-find | [DSU](nivel-2/dsu.md) |
| AL3b | Fenwick y *segment tree* | [Fenwick](nivel-3/fenwick.md), [*Segment tree*](nivel-3/segment-tree.md) |
| AL3b | LCA en $O(\log n)$ | [Árboles y LCA](nivel-3/arboles-lca.md) |
| AL3b | *Tries* | [*Tries*](nivel-3/tries.md) |
| AL3b | BST balanceados y aumentados | [Árboles balanceados (*treap*)](nivel-3/arboles-balanceados.md) |
| AL3b | Descomposición de árboles (*heavy-light*, centroide) | [*Heavy-light*](nivel-3/heavy-light.md), [Centroides](nivel-3/centroides.md) |
| AL3b | Estructuras persistentes y anidadas | [Persistentes](nivel-3/persistentes.md), [Anidadas](nivel-3/estructuras-anidadas.md) |
| AL7 | Gramáticas en notación BNF | [Gramáticas y análisis de expresiones](nivel-2/gramaticas.md) |
| AL8 | Análisis amortizado | [Análisis de complejidad](../empezar/analisis-complejidad.md#6-analisis-amortizado) |
| AL10 | Geometría: producto cruz, área, envolvente convexa, compresión, barrido de línea | [Geometría computacional básica](nivel-3/geometria.md) |
| SE | Invariantes y corrección de algoritmos | [Demostraciones](../empezar/demostraciones.md) |
| SE | Pruebas y depuración | [Pruebas y depuración](nivel-0/pruebas-depuracion.md) |

## Qué se deja fuera, y por qué

Estos temas están **explícitamente excluidos** del sílabo. La guía no los enseña en el track, y si aparecen están en el [track ICPC](../icpc/index.md) como material opcional para el ICPC y Codeforces:

- **División modular e inversos**: el sílabo solo incluye sumar, restar y multiplicar módulo $m$.
- **Algoritmos y estructuras para strings**: KMP, *hashing* de Rabin-Karp, arreglos y árboles de sufijos, autómata de sufijos, Aho-Corasick.
- **Tablas hash**, incluidas sus estrategias de colisión.
- **Resolver relaciones de recurrencia** y el lema de Burnside.
- **Álgebra lineal, FFT, cálculo, estadística.**
- **Teoría de juegos combinatoria avanzada** (NIM con XOR, Sprague-Grundy). Solo el *minimax* básico está incluido.
- **Flujo de costo mínimo**, matroides, emparejamientos en grafos generales y las implementaciones más eficientes de flujo.
- ***Link-cut trees***, estructuras bidimensionales y persistencia compleja.
- **Trigonometría y geometría en 3 dimensiones.**
- **Cálculos con decimales no triviales**: el sílabo pide evitar los números de coma flotante y trabajar con enteros.
- **P y NP, computabilidad.**

!!! note "Tablas hash y `unordered_map`"
    Como las tablas hash están excluidas, los problemas de la IOI no deberían **requerirlas**. Eso no nos impide usar `unordered_map` si lo preferimos, pero `map` siempre es suficiente, y es más seguro porque no se puede atacar con entradas adversas.

También queda **fuera de foco** (no se espera, y rara vez aparece): algoritmos aleatorizados, heurísticas, autómatas finitos, expresiones regulares, asignación dinámica de memoria, notaciones $o$, $\Omega$ y $\Theta$, y algoritmos distribuidos, paralelos o criptográficos. En esta guía, la [*sparse table*](../icpc/nivel-2/sparse-table.md) cae en esta categoría porque el sílabo no la menciona.

## Cómo usar esta página

1. Miremos la columna "Dónde se cubre" y avancemos por la ruta de cada [nivel](index.md).
2. Si falta algún tema, está en el [catálogo](../temas.md#temas-por-escribir). Y si queremos escribir uno, miremos la [plantilla de tema](../base/plantilla-tema.md) y [cómo contribuir](../contribuir.md).
3. Antes de una competencia, repasemos la columna de **incluido, no para el enunciado**: es lo que más hace falta y menos se anuncia.
