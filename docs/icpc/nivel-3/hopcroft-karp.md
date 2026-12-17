---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Hopcroft-Karp

!!! abstract "En una frase"
    **Hopcroft-Karp** nos da el emparejamiento máximo en un grafo bipartito en $O(E\sqrt{V})$: en cada fase, un BFS arma capas y un DFS aumenta **varios caminos más cortos a la vez**.

## Qué cubre

- Por qué el algoritmo de Kuhn puede ser demasiado lento.
- Fases con BFS y DFS por capas.
- Una versión con DFS **iterativo**, segura para grafos grandes.

## Intuición

El algoritmo de Kuhn busca **un** camino aumentante a la vez, en $O(V \cdot E)$ en el peor caso. Hopcroft y Karp observaron que, si en cada ronda aumentamos un **conjunto máximo de caminos más cortos disjuntos**, el largo del camino más corto crece, y solo hacen falta $O(\sqrt{V})$ rondas.

## Concepto

Cada **fase** hace dos pasos:

1. **BFS** desde todos los vértices libres de la izquierda, alternando aristas fuera y dentro del emparejamiento, para asignar a cada vértice su **distancia** (capa). Si no se llega a ningún vértice libre de la derecha, no hay más caminos aumentantes y termina.
2. **DFS** desde cada vértice libre de la izquierda, siguiendo solo aristas que **suben de capa en 1**. Cuando encuentra un vértice libre de la derecha, invierte el camino. Los vértices que fracasan se marcan como muertos para no volver a explorarlos.

Tiempo total: $O(E\sqrt{V})$. Para $V = 10^5$ y $E = 5 \cdot 10^5$, corre en menos de un segundo.

!!! tip "Cuándo vale la pena"
    Con $V \le 1000$ casi siempre basta Kuhn. Con $V$ entre $10^4$ y $10^5$ (o cuando un problema de CSES de flujo bipartito está al límite), conviene usar Hopcroft-Karp. Con **capacidades o costos**, vuelves a [flujo](flujo-matching.md) o a [flujo de costo mínimo](flujo-costo-minimo.md).

!!! warning "Recursión profunda"
    En un grafo con forma de cadena, un camino aumentante puede tener $10^5$ vértices, y un DFS recursivo desborda la pila de Windows (~1 MB). La implementación de abajo usa una **pila explícita**.

**Relación con otros resultados.** Con el emparejamiento máximo obtenemos la cobertura mínima de vértices y el conjunto independiente máximo ([König](hall-konig-dilworth.md)).

## Ejemplo resuelto

**Problema.** Un grafo bipartito con $n_l$ vértices a la izquierda, $n_r$ a la derecha y $m$ aristas. Imprima el tamaño del emparejamiento máximo.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Hopcroft-Karp: emparejamiento máximo en un grafo bipartito en O(E sqrt(V)).
// En cada fase, un BFS arma capas de caminos aumentantes MÁS CORTOS y un DFS busca varios caminos disjuntos a la vez.
int nl, nr;
vector<vector<int>> g;
vector<int> mate_l, mate_r, dist, it;

bool bfs() {
    queue<int> q;
    fill(dist.begin(), dist.end(), -1);
    for (int v = 0; v < nl; v++)
        if (mate_l[v] == -1) dist[v] = 0, q.push(v);
    bool hay = false;
    while (!q.empty()) {
        int v = q.front();
        q.pop();
        for (int u : g[v]) {
            int w = mate_r[u];
            if (w == -1) hay = true;                       // llegamos a un vértice libre de la derecha: hay camino aumentante
            else if (dist[w] == -1) dist[w] = dist[v] + 1, q.push(w);
        }
    }
    return hay;
}

// DFS iterativo (sin recursión: los caminos pueden ser muy largos): intenta aumentar desde la raíz 'r'.
bool dfs(int r) {
    vector<int> pila = {r};
    while (!pila.empty()) {
        int v = pila.back();
        if (it[v] == (int)g[v].size()) { dist[v] = -1; pila.pop_back(); continue; }   // callejón sin salida
        int u = g[v][it[v]];
        int w = mate_r[u];
        if (w == -1) {                                     // camino completo: se recorre la pila invirtiendo el emparejamiento
            for (int i = pila.size() - 1; i >= 0; i--) {
                int a = pila[i], b = g[a][it[a]];
                mate_l[a] = b, mate_r[b] = a;
            }
            return true;
        }
        if (dist[w] == dist[v] + 1) pila.push_back(w);     // seguir por la capa siguiente
        else it[v]++;
        // si w fracasa, se saca de la pila con dist = -1 y, al volver a v, la condición anterior falla y se avanza con it[v]++
    }
    return false;
}

int main() {
    int m;
    scanf("%d %d %d", &nl, &nr, &m);
    g.assign(nl, {});
    for (int i = 0; i < m; i++) {
        int a, b;
        scanf("%d %d", &a, &b);
        g[a - 1].push_back(b - 1);
    }
    mate_l.assign(nl, -1), mate_r.assign(nr, -1), dist.assign(nl, -1), it.assign(nl, 0);
    int total = 0;
    while (bfs()) {
        fill(it.begin(), it.end(), 0);
        for (int v = 0; v < nl; v++)
            if (mate_l[v] == -1 && dfs(v)) total++;
    }
    printf("%d\n", total);
    return 0;
}
```

Comprobé el programa contra Kuhn en 500 grafos aleatorios pequeños. Con una cadena de $10^5$ vértices por lado (el peor caso para la recursión) responde en 0,24 s, y con $10^5$ vértices y $5 \cdot 10^5$ aristas aleatorias, en 0,7 s.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [School Dance](https://cses.fi/problemset/task/1696) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [pspspsps](https://codeforces.com/problemset/problem/2049/B) | Codeforces 2049B | 1300 | fuerza bruta, constructivo, emparejamientos, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Alyona and a Narrow Fridge](https://codeforces.com/problemset/problem/1119/B) | Codeforces 1119B | 1300 | búsqueda binaria, flujos, voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Coin Grid](https://cses.fi/problemset/task/1709) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Distinct Routes](https://cses.fi/problemset/task/1711) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Armchairs](https://codeforces.com/problemset/problem/1525/D) | Codeforces 1525D | 1800 | DP, flujos, emparejamientos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Array and Operations](https://codeforces.com/problemset/problem/498/C) | Codeforces 498C | 2100 | flujos, emparejamientos, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Maximize Mex](https://codeforces.com/problemset/problem/1139/E) | Codeforces 1139E | 2400 | flujos, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Little C Loves 3 II](https://codeforces.com/problemset/problem/1034/B) | Codeforces 1034B | 2200 | fuerza bruta, constructivo, flujos, emparejamientos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Bricks](https://codeforces.com/problemset/problem/1404/E) | Codeforces 1404E | 2800 | flujos, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Rectangle Painting 2](https://codeforces.com/problemset/problem/1198/E) | Codeforces 1198E | 2500 | flujos, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Double Sort II](https://codeforces.com/problemset/problem/1783/F) | Codeforces 1783F | 2500 | DFS, flujos, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **DFS recursivo** en grafos con caminos largos: desbordamiento de pila.
- **No reiniciar `it`** (el puntero a la siguiente arista de cada vértice) al empezar una fase: se pierden aristas.
- **No marcar los vértices muertos** (`dist = -1`): el DFS vuelve a explorarlos y se pierde la cota $O(E\sqrt{V})$.
- **Aumentar solo un camino por fase**: se vuelve Kuhn con BFS.
- **Aristas repetidas** o índices mal convertidos entre 0 y 1.
