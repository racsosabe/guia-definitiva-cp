# Nivel 1 · Temas básicos

**Meta:** las técnicas que aparecen en casi todos los regionales: voraz, DP clásica, grafos con pesos y aritmética.

**Estado del nivel:** 23 temas disponibles, 0 parciales y 0 por escribir.

!!! info "Los temas que se repiten con el track IOI"
    Si un tema también está en el [track IOI](../../ioi/index.md), aquí se muestra el mismo texto (una sola fuente), así que no hay dos versiones que se desactualicen.

Leyenda: :material-check-circle: Disponible · :material-progress-check: Parcial · :material-circle-outline: Por escribir.

## Algoritmos greedy

### Planificación de intervalos

| Tema | Estado | Dónde se estudia |
|---|---|---|
| Interval Scheduling | :material-check-circle: Disponible | [Voraz (*greedy*)](voraz.md) |
| Interval Partitioning | :material-check-circle: Disponible | [Planificación de intervalos y de tareas con plazo](planificacion-intervalos.md) |
| Minimizing Lateness | :material-check-circle: Disponible | [Planificación de intervalos y de tareas con plazo](planificacion-intervalos.md) |

## Programación dinámica I

### Mochila y subsecuencias

| Tema | Estado | Dónde se estudia |
|---|---|---|
| Introducción a la DP | :material-check-circle: Disponible | [Introducción a DP](dp-intro.md) — Estado, transición y caso base. |
| Subset sum | :material-check-circle: Disponible | [DP: reconstruir la solución, ahorrar memoria y *subset sum* con `bitset`](dp-reconstruccion-memoria.md) · [DP clásica: mochila y subsecuencias](dp-clasica.md) |
| LCS | :material-check-circle: Disponible | [DP clásica: mochila y subsecuencias](dp-clasica.md) |
| LIS | :material-check-circle: Disponible | [Subsecuencia creciente más larga (LIS)](lis.md) |
| Edit distance | :material-check-circle: Disponible | [DP clásica: mochila y subsecuencias](dp-clasica.md) |

### Reconstrucción y memoria

| Tema | Estado | Dónde se estudia |
|---|---|---|
| Recuperar soluciones | :material-check-circle: Disponible | [DP: reconstruir la solución, ahorrar memoria y *subset sum* con `bitset`](dp-reconstruccion-memoria.md) |
| Ahorrar memoria | :material-check-circle: Disponible | [DP: reconstruir la solución, ahorrar memoria y *subset sum* con `bitset`](dp-reconstruccion-memoria.md) |

## Grafos I

### Recorridos

| Tema | Estado | Dónde se estudia |
|---|---|---|
| Cuadrículas como grafos | :material-check-circle: Disponible | [Cuadrículas como grafos](grafos-cuadriculas.md) |
| DFS para recorrer grafos | :material-check-circle: Disponible | [Grafos: representación y recorridos](grafos-recorridos.md) |
| BFS | :material-check-circle: Disponible | [Grafos: representación y recorridos](grafos-recorridos.md) |

### Caminos mínimos

| Tema | Estado | Dónde se estudia |
|---|---|---|
| Floyd-Warshall | :material-check-circle: Disponible | [Caminos mínimos: Bellman-Ford y Floyd-Warshall](bellman-ford-floyd.md) |
| Algoritmo de Dijkstra | :material-check-circle: Disponible | [Caminos mínimos: Dijkstra](dijkstra.md) |
| Algoritmo de Bellman-Ford | :material-check-circle: Disponible | [Caminos mínimos: Bellman-Ford y Floyd-Warshall](bellman-ford-floyd.md) |

### Árboles de expansión y conectividad

| Tema | Estado | Dónde se estudia |
|---|---|---|
| Árbol de expansión mínima | :material-check-circle: Disponible | [Árbol de expansión mínima](mst.md) |
| Union-Find | :material-check-circle: Disponible | [DSU (*union-find*)](dsu.md) |

## Teoría de números

### MCD, primos y cribas

| Tema | Estado | Dónde se estudia |
|---|---|---|
| Aritmética modular y potencia rápida | :material-check-circle: Disponible | [Aritmética modular y potencia rápida](modular.md) |
| GCD | :material-check-circle: Disponible | [Divisibilidad, MCD y criba](divisibilidad.md) |
| GCD extendido | :material-check-circle: Disponible | [MCD extendido y test de primalidad (Miller-Rabin)](gcd-extendido-primalidad.md) |
| Test de primalidad | :material-check-circle: Disponible | [MCD extendido y test de primalidad (Miller-Rabin)](gcd-extendido-primalidad.md) · [Divisibilidad, MCD y criba](divisibilidad.md) |
| Criba de Eratóstenes | :material-check-circle: Disponible | [Divisibilidad, MCD y criba](divisibilidad.md) |

## Ya puedes pasar al siguiente nivel si…

- [ ] Distingues cuándo un problema se resuelve con un voraz y cuándo hace falta DP
- [ ] Implementas Dijkstra, Floyd-Warshall y Kruskal sin consultar
- [ ] Calculas MCD, criba y potencias modulares de memoria
