---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Emparejamiento en grafos generales (*blossom*)

!!! abstract "En una frase"
    En un grafo que **no es bipartito**, los caminos aumentantes pueden pasar por **ciclos impares**; el algoritmo de Edmonds los **contrae** ("*blossoms*") para encontrar el emparejamiento máximo en $O(V^3)$.

## Qué cubre

- Por qué fallan los caminos aumentantes ingenuos en ciclos impares.
- Árbol alternante, *blossom* y contracción.
- Una implementación compacta de $O(V^3)$.

## Intuición

En un grafo bipartito, buscar un camino aumentante con BFS funciona porque un vértice solo puede tener una "paridad" (nivel par o impar). En un grafo general, un ciclo **impar** hace que un mismo vértice sea alcanzable por un camino par **y** otro impar, y la búsqueda queda ciega. La salida es tratar todo el ciclo como **un solo super-vértice**.

## Concepto

Buscamos un camino aumentante desde un vértice libre $r$, construyendo un **árbol alternante**: los vértices a distancia par desde $r$ ("externos") y los de distancia impar ("internos").

- Si desde un vértice **externo** $v$ hay una arista a un vértice libre $u$: **camino aumentante**, y lo invertimos.
- Si hay una arista entre dos vértices **externos** $v$ y $u$, se cerró un ciclo impar (el *blossom*). Encontramos su base (el ancestro común más bajo en el árbol) y **todos sus vértices pasan a ser externos** con esa misma base.
- Si lleva a un vértice no visitado, que está emparejado, lo agregamos a él y a su pareja al árbol.

Cada fase cuesta $O(V^2)$ o $O(E + V\,\cdot\,\text{contracciones})$ y hay $V$ fases: $O(V^3)$ con la versión con arreglos; suficiente para $V \le 500$–$2000$ en ICPC.

!!! tip "Cuándo importa"
    Si el grafo es bipartito, usemos [flujo o Kuhn](flujo-matching.md). Si no lo es (por ejemplo, "parejas de estudiantes que se llevan bien", sin sexos), necesitamos esta versión. Un emparejamiento perfecto en grafos generales también se puede decidir con el **determinante de la matriz de Tutte** módulo un primo (aleatorizado), útil cuando solo piden saber si existe.

## Ejemplo resuelto

**Problema.** Dado un grafo no dirigido, imprima el tamaño del emparejamiento máximo y las parejas.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Emparejamiento máximo en un grafo GENERAL (no bipartito): algoritmo de Edmonds con "blossoms" (ciclos impares), O(V^3).
// Se busca un camino aumentante con BFS; al encontrar un ciclo impar, se contrae (marcando una base común) y se sigue.
int n;
vector<vector<int>> g;
vector<int> pareja, padre, base, cola;
vector<bool> en_cola, en_blossom;

int lca(int a, int b) {                                    // ancestro común de a y b entre las bases del árbol alternante
    vector<bool> visto(n, false);
    while (true) {
        a = base[a];
        visto[a] = true;
        if (pareja[a] == -1) break;
        a = padre[pareja[a]];
    }
    while (true) {
        b = base[b];
        if (visto[b]) return b;
        b = padre[pareja[b]];
    }
}

void marcar_camino(int v, int b, int hijo) {               // marca el camino de v hasta la base b, apuntando "padre" hacia el otro lado
    while (base[v] != b) {
        en_blossom[base[v]] = en_blossom[base[pareja[v]]] = true;
        padre[v] = hijo;
        hijo = pareja[v];
        v = padre[pareja[v]];
    }
}

int camino_aumentante(int raiz) {
    fill(en_cola.begin(), en_cola.end(), false);
    fill(padre.begin(), padre.end(), -1);
    for (int i = 0; i < n; i++) base[i] = i;
    cola.clear();
    cola.push_back(raiz);
    en_cola[raiz] = true;
    for (size_t qi = 0; qi < cola.size(); qi++) {
        int v = cola[qi];
        for (int u : g[v]) {
            if (base[v] == base[u] || pareja[v] == u) continue;
            if (u == raiz || (pareja[u] != -1 && padre[pareja[u]] != -1)) {   // u está en un nivel par: se encontró un ciclo impar
                int b = lca(v, u);
                fill(en_blossom.begin(), en_blossom.end(), false);
                marcar_camino(v, b, u);
                marcar_camino(u, b, v);
                for (int i = 0; i < n; i++)
                    if (en_blossom[base[i]]) {             // contraer el blossom: todos pasan a tener base b
                        base[i] = b;
                        if (!en_cola[i]) en_cola[i] = true, cola.push_back(i);
                    }
            } else if (padre[u] == -1) {
                padre[u] = v;
                if (pareja[u] == -1) return u;             // camino aumentante encontrado
                en_cola[pareja[u]] = true;
                cola.push_back(pareja[u]);
            }
        }
    }
    return -1;
}

int main() {
    int m;
    scanf("%d %d", &n, &m);
    g.assign(n, {});
    for (int i = 0; i < m; i++) {
        int a, b;
        scanf("%d %d", &a, &b);
        a--, b--;
        g[a].push_back(b), g[b].push_back(a);
    }
    pareja.assign(n, -1), padre.assign(n, -1), base.assign(n, 0), en_cola.assign(n, false), en_blossom.assign(n, false);
    int total = 0;
    for (int i = 0; i < n; i++) {
        if (pareja[i] != -1) continue;
        int v = camino_aumentante(i);
        if (v == -1) continue;
        total++;
        while (v != -1) {                                  // invertir el camino aumentante
            int pv = padre[v], ppv = pareja[pv];
            pareja[v] = pv, pareja[pv] = v;
            v = ppv;
        }
    }
    printf("%d\n", total);
    for (int i = 0; i < n; i++)
        if (pareja[i] > i) printf("%d %d\n", i + 1, pareja[i] + 1);
    return 0;
}
```

Comprobé el programa contra una búsqueda exhaustiva en 500 grafos de hasta 9 vértices, verificando además que las parejas impresas sean aristas válidas y sin vértices repetidos. Con $n = 2000$ y 8000 aristas aleatorias corre en una fracción de segundo.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [School Dance](https://cses.fi/problemset/task/1696) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Download Speed](https://cses.fi/problemset/task/1694) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Alternating Path](https://codeforces.com/problemset/problem/2204/D) | Codeforces 2204D | 1400 | constructivo, DFS, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Coin Grid](https://cses.fi/problemset/task/1709) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Distinct Routes](https://cses.fi/problemset/task/1711) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Dijkstra?](https://codeforces.com/problemset/problem/20/C) | Codeforces 20C | 1900 | grafos, caminos mínimos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Maximize Mex](https://codeforces.com/problemset/problem/1139/E) | Codeforces 1139E | 2400 | flujos, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Traveling Graph](https://codeforces.com/problemset/problem/21/D) | Codeforces 21D | 2400 | máscaras de bits, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Catowice City](https://codeforces.com/problemset/problem/1239/D) | Codeforces 1239D | 2400 | 2-SAT, DFS, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Bricks](https://codeforces.com/problemset/problem/1404/E) | Codeforces 1404E | 2800 | flujos, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Rectangle Painting 2](https://codeforces.com/problemset/problem/1198/E) | Codeforces 1198E | 2500 | flujos, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Double Sort II](https://codeforces.com/problemset/problem/1783/F) | Codeforces 1783F | 2500 | DFS, flujos, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Aplicar Kuhn a un grafo no bipartito**: da un emparejamiento no máximo sin avisar.
- **No recalcular `base`** al empezar cada búsqueda.
- **Olvidar que los vértices del *blossom* se agregan a la cola**: pierden aristas por explorar.
- **Reconstruir mal el camino** (los `padre` de los vértices contraídos se reorientan con `marcar_camino`).
- **Confundir con flujo**: el flujo no modela ciclos impares.
