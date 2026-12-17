# Nivel 2 · Temas intermedios

**Meta:** modelar problemas como grafos y como estados de programación dinámica.

**En el sílabo de la IOI:** DS4, DS5, NG, AL2 y AL3a. Podemos ver la [cobertura completa](../silabo.md).

**Duración orientativa:** 3 a 4 meses, con 6 a 8 horas por semana.

## Temas de este nivel

### Grafos

| # | Tema | Qué aprenderás |
|---|---|---|
| 1 | [Grafos: representación y recorridos](grafos-recorridos.md) | Lista de adyacencia, BFS, DFS, componentes y grafos bipartitos |
| 2 | [Cuadrículas como grafos](grafos-cuadriculas.md) | BFS en laberintos y reconstrucción de caminos |
| 3 | [Árboles](arboles.md) | Raíz, subárboles y diámetro |
| 4 | [Caminos mínimos: Dijkstra](dijkstra.md) | Distancias con pesos no negativos |
| 5 | [Bellman-Ford y Floyd-Warshall](bellman-ford-floyd.md) | Pesos negativos, ciclos negativos y todos los pares |
| 6 | [DSU (*union-find*)](dsu.md) | Grupos que se van uniendo |
| 7 | [Árbol de expansión mínima](mst.md) | Kruskal para conectar todo con costo mínimo |
| 8 | [Orden topológico](orden-topologico.md) | Dependencias, ciclos y DP sobre grafos dirigidos |
| 9 | [Caminos y ciclos de Euler](euler.md) | Recorrer todas las aristas una vez (Hierholzer) |

### Programación dinámica

| # | Tema | Qué aprenderás |
|---|---|---|
| 10 | [Introducción a DP](dp-intro.md) | Estado, transición y casos base |
| 11 | [DP clásica](dp-clasica.md) | Mochila, LCS y distancia de edición |

### Matemática

| # | Tema | Qué aprenderás |
|---|---|---|
| 12 | [Aritmética modular y potencia rápida](modular.md) | Sumas, productos y potencias módulo $m$ |
| 13 | [Divisibilidad, MCD y criba](divisibilidad.md) | Primos, factorización y divisores |
| 14 | [Conteo básico](conteo.md) | Pascal e inclusión-exclusión |

### Lenguajes

| # | Tema | Qué aprenderás |
|---|---|---|
| 15 | [Gramáticas (BNF) y análisis de expresiones](gramaticas.md) | Leer una gramática y evaluar expresiones con descenso recursivo |

## Práctica de formato

- [ ] Una **Fase 2** anterior de la OPI como *virtual contest* (recuerda: solo C++)
- [ ] Tres concursos en vivo de Codeforces o AtCoder, con *upsolving* de cada uno (ver [Rutina y upsolving](../../entrenar.md))

## Ya puedes pasar al siguiente nivel si…

- [ ] Implementas BFS, DFS, Dijkstra y Kruskal de memoria
- [ ] Planteas un estado de DP escribiendo qué significa `dp[i]` en palabras
- [ ] Resolviste al menos 10 problemas de grafos y 10 de DP
- [ ] En una Fase 2 anterior logras puntaje en varios problemas, aunque sea parcial
