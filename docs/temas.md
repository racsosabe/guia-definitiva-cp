# Catálogo de temas

Todos los temas técnicos de la guía, organizados por nivel. Sirven para los dos tracks: el **IOI** los recorre en orden, y el **ICPC** los toma según su [ruta individual](icpc/ruta.md).

Cada tema muestra arriba quién lo escribió, cuándo se creó, cuándo se actualizó por última vez y su estado (*borrador* o *revisado*). Si quieres escribir uno, mira la [plantilla de tema](base/plantilla-tema.md).

## Empezar · Teoría

Base teórica para todos los niveles: conviene leerla en paralelo al Nivel 0.

- [Análisis de complejidad: la teoría completa](empezar/analisis-complejidad.md)
- [Matemática discreta básica](empezar/matematica-discreta.md)
- [Demostraciones](empezar/demostraciones.md)

## Nivel 0 · Fundamentos

- [Entrada y salida en C++](ioi/nivel-0/entrada-salida.md)
- [Tipos de datos y desbordamiento](ioi/nivel-0/tipos-datos.md)
- [Condicionales y bucles](ioi/nivel-0/control.md)
- [Arreglos, `vector` y `string`](ioi/nivel-0/arreglos-strings.md)
- [Funciones y recursión](ioi/nivel-0/recursion.md)
- [STL esencial](ioi/nivel-0/stl-esencial.md)
- [Complejidad](ioi/nivel-0/complejidad.md)
- [Pruebas y depuración](ioi/nivel-0/pruebas-depuracion.md)

## Nivel 1 · Temas básicos

- [Ordenamiento y comparadores](ioi/nivel-1/ordenamiento.md)
- [Búsqueda binaria](ioi/nivel-1/busqueda-binaria.md)
- [Dos punteros](ioi/nivel-1/dos-punteros.md)
- [Sumas de prefijos](ioi/nivel-1/prefijos.md)
- [Pilas, colas y *heaps*](ioi/nivel-1/pilas-colas-heaps.md)
- [Voraz (*greedy*)](ioi/nivel-1/voraz.md)
- [Divide y vencerás](ioi/nivel-1/divide-y-venceras.md)
- [Fuerza bruta y backtracking](ioi/nivel-1/fuerza-bruta.md)
- [Enteros grandes y otras bases](ioi/nivel-1/enteros-grandes.md)
- [Listas enlazadas](ioi/nivel-1/listas-enlazadas.md)

## Nivel 2 · Temas intermedios

- [Grafos: representación y recorridos](ioi/nivel-2/grafos-recorridos.md)
- [Cuadrículas como grafos](ioi/nivel-2/grafos-cuadriculas.md)
- [Árboles: raíz, subárboles y diámetro](ioi/nivel-2/arboles.md)
- [Caminos mínimos: Dijkstra](ioi/nivel-2/dijkstra.md)
- [Caminos mínimos: Bellman-Ford y Floyd-Warshall](ioi/nivel-2/bellman-ford-floyd.md)
- [DSU (*union-find*)](ioi/nivel-2/dsu.md)
- [Árbol de expansión mínima](ioi/nivel-2/mst.md)
- [Orden topológico](ioi/nivel-2/orden-topologico.md)
- [Caminos y ciclos de Euler](ioi/nivel-2/euler.md)
- [Introducción a DP](ioi/nivel-2/dp-intro.md)
- [DP clásica: mochila y subsecuencias](ioi/nivel-2/dp-clasica.md)
- [Aritmética modular y potencia rápida](ioi/nivel-2/modular.md)
- [Divisibilidad, MCD y criba](ioi/nivel-2/divisibilidad.md)
- [Conteo básico: Pascal e inclusión-exclusión](ioi/nivel-2/conteo.md)
- [Gramáticas (BNF) y análisis de expresiones](ioi/nivel-2/gramaticas.md)

## Nivel 3 · Temas avanzados

- [Árbol de Fenwick (BIT)](ioi/nivel-3/fenwick.md)
- [*Segment tree*](ioi/nivel-3/segment-tree.md)
- [*Tries*](ioi/nivel-3/tries.md)
- [Árboles de búsqueda balanceados (*treap*)](ioi/nivel-3/arboles-balanceados.md)
- [Estructuras persistentes](ioi/nivel-3/persistentes.md)
- [Estructuras anidadas](ioi/nivel-3/estructuras-anidadas.md)
- [Árboles y LCA](ioi/nivel-3/arboles-lca.md)
- [Centroides y su descomposición](ioi/nivel-3/centroides.md)
- [Descomposición *heavy-light*](ioi/nivel-3/heavy-light.md)
- [Conectividad: componentes fuertes y puentes](ioi/nivel-3/conectividad.md)
- [Flujo máximo y emparejamiento bipartito](ioi/nivel-3/flujo-matching.md)
- [Juegos: posiciones ganadoras y *minimax*](ioi/nivel-3/juegos.md)
- [Geometría computacional básica](ioi/nivel-3/geometria.md)
- [DP con máscaras de bits](ioi/nivel-3/dp-bitmask.md)
- [Formatos de la IOI](ioi/nivel-3/formatos-ioi.md)

## Track ICPC

El track ICPC tiene sus propios cuatro niveles: [Nivel 0](icpc/nivel-0/index.md), [Nivel 1](icpc/nivel-1/index.md), [Nivel 2](icpc/nivel-2/index.md) y [Nivel 3](icpc/nivel-3/index.md). Los temas que también están en el track IOI aparecen en las dos listas y muestran **el mismo texto** (una sola fuente por tema). Las siguientes páginas son propias del ICPC, porque el [sílabo de la IOI](ioi/silabo.md) las excluye o no las menciona:

### Nivel 0

- [Leer líneas con `stringstream` y la biblioteca `<algorithm>`](icpc/nivel-0/sstream-algoritmos.md)
- [Backtracking clásico: reinas y Sudoku](icpc/nivel-0/backtracking-clasico.md)
- [Ordenamientos simples y *radix sort*](icpc/nivel-0/ordenamientos-simples.md)
- [Búsqueda ternaria](icpc/nivel-0/busqueda-ternaria.md)

### Nivel 1

- [Planificación de intervalos y de tareas con plazo](icpc/nivel-1/planificacion-intervalos.md)
- [DP: reconstruir la solución, ahorrar memoria y *subset sum* con `bitset`](icpc/nivel-1/dp-reconstruccion-memoria.md)
- [Subsecuencia creciente más larga (LIS)](icpc/nivel-1/lis.md)
- [MCD extendido y test de primalidad (Miller-Rabin)](icpc/nivel-1/gcd-extendido-primalidad.md)

### Nivel 2

- [Submáscaras y máscaras en otras bases](icpc/nivel-2/submascaras.md)
- [Esperanza, método de la contribución y cadenas de Markov](icpc/nivel-2/probabilidad-esperanza.md)
- [DP de dígitos](icpc/nivel-2/dp-digitos.md)
- [2-SAT](icpc/nivel-2/dos-sat.md)
- [Funciones multiplicativas, criba lineal y teoremas de Euler y Fermat](icpc/nivel-2/funciones-multiplicativas.md)
- [Inverso modular y división](icpc/nivel-2/inverso-modular.md)
- [Teorema chino del resto](icpc/nivel-2/teorema-chino.md)
- [Eliminación gaussiana (reales y módulo $p$)](icpc/nivel-2/gauss.md)
- [Exponenciación de matrices y recurrencias lineales](icpc/nivel-2/exponenciacion-matrices.md)
- [Strings: función Z y *hashing*](icpc/nivel-2/strings.md)
- [KMP y algoritmo de Manacher](icpc/nivel-2/kmp-manacher.md)
- [*Sparse table*](icpc/nivel-2/sparse-table.md)
- [Descomposición en raíz, algoritmo de Mo y mínimo deslizante](icpc/nivel-2/sqrt-mo.md)
- [Componentes biconexas y puntos de articulación](icpc/nivel-2/biconexas.md)
- [DP en árboles y re-enraizamiento](icpc/nivel-2/dp-arboles.md)
- [Geometría: producto escalar, rectas y polígonos](icpc/nivel-2/geometria-rectas-poligonos.md)
- [Par de puntos más cercano](icpc/nivel-2/par-cercano.md)
- [Combinatoria con factoriales e inversos](icpc/nivel-2/combinatoria.md)
- [Números de Catalán y desarreglos](icpc/nivel-2/catalan-desarreglos.md)

### Nivel 3

- [Código de Huffman y caché óptimo](icpc/nivel-3/huffman-cache.md)
- [Matroides y el algoritmo voraz](icpc/nivel-3/matroides.md)
- [Factorización con *Pollard's rho*](icpc/nivel-3/pollard-rho.md)
- [Ciclo de promedio mínimo y arborescencia de costo mínimo](icpc/nivel-3/optimizacion-grafos-dirigidos.md)
- [Arreglo de sufijos y LCP](icpc/nivel-3/arreglo-sufijos.md)
- [Aho-Corasick](icpc/nivel-3/aho-corasick.md)
- [Autómata de sufijos](icpc/nivel-3/automata-sufijos.md)
- [*Segment tree* con propagación perezosa](icpc/nivel-3/segment-tree-lazy.md)
- [*Treap* implícito](icpc/nivel-3/treap-implicito.md)
- [*Link-cut tree*](icpc/nivel-3/link-cut.md)
- [KD-tree y *disjoint sparse table*](icpc/nivel-3/kd-tree-disjoint-sparse.md)
- [Optimizaciones de DP: divide y vencerás y Knuth](icpc/nivel-3/dp-dc-knuth.md)
- [DP con *convex hull trick* y árbol de Li Chao](icpc/nivel-3/dp-cht-lichao.md)
- [DP sobre subconjuntos (SOS)](icpc/nivel-3/dp-sos.md)
- [SMAWK y LARSCH: DP 1D/1D con matrices de Monge](icpc/nivel-3/smawk-larsch.md)
- [Línea de barrido (*sweep line*)](icpc/nivel-3/sweep-line.md)
- [Rotating calipers](icpc/nivel-3/rotating-calipers.md)
- [Teorema de Pick y área numérica](icpc/nivel-3/pick-area-numerica.md)
- [Unión de círculos y barrido circular](icpc/nivel-3/union-circulos.md)
- [Karatsuba](icpc/nivel-3/karatsuba.md)
- [FFT y NTT](icpc/nivel-3/fft-ntt.md)
- [*Meet in the middle*](icpc/nivel-3/meet-in-the-middle.md)
- [Emparejamiento estable](icpc/nivel-3/stable-marriage.md)
- [Isomorfismo de árboles](icpc/nivel-3/isomorfismo-arboles.md)
- [Emparejamiento en grafos generales (*blossom*)](icpc/nivel-3/matching-general.md)
- [Flujo de costo mínimo y circulaciones](icpc/nivel-3/flujo-costo-minimo.md)
- [Algoritmo húngaro](icpc/nivel-3/hungaro.md)
- [Árbol de Gomory-Hu](icpc/nivel-3/gomory-hu.md)
- [Hall, König y Dilworth](icpc/nivel-3/hall-konig-dilworth.md)
- [Nim y valores de Grundy](icpc/nivel-3/nim-grundy.md)
- [Cartero chino y árbol de Steiner](icpc/nivel-3/cartero-steiner.md)
- [Lema de Burnside](icpc/nivel-3/burnside.md)
- [Teorema de Kirchhoff](icpc/nivel-3/kirchhoff.md)
- [Teorema de Lucas](icpc/nivel-3/lucas.md)
- [*Small-to-large* y unión de conjuntos](icpc/nivel-3/small-to-large.md)
- [Conectividad dinámica offline y DSU con reversión](icpc/nivel-3/conectividad-offline.md)
- [Intersección de semiplanos](icpc/nivel-3/interseccion-semiplanos.md)
- [Interpolación de Lagrange](icpc/nivel-3/interpolacion-lagrange.md)
- [Hopcroft-Karp](icpc/nivel-3/hopcroft-karp.md)
- [*Aliens trick* (optimización lambda)](icpc/nivel-3/aliens-trick.md)

## Temas por escribir

Ideas para contribuir:

- **Track IOI:** el sílabo ya está cubierto de punta a punta (mira la [cobertura](ioi/silabo.md)). Lo que ayuda ahora es revisar los borradores y añadir más problemas y ejemplos.
- **Track ICPC:** los temas marcados "Por escribir" en las páginas de cada nivel ([0](icpc/nivel-0/index.md), [1](icpc/nivel-1/index.md), [2](icpc/nivel-2/index.md), [3](icpc/nivel-3/index.md)); ya no queda ninguno. Lo que más ayuda ahora es revisar las tablas de problemas de cada página.
