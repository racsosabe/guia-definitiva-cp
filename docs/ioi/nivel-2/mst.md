---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "AL3a"
---

# Árbol de expansión mínima (MST)

!!! abstract "En una frase"
    Conectamos todos los nodos de un grafo con el menor costo total posible, usando exactamente $n - 1$ aristas.

## Qué cubre

- Qué es un árbol de expansión mínima.
- El algoritmo de Kruskal.
- Detectar si el grafo no se puede conectar.

## Intuición

Pensemos que queremos tender cables entre $n$ casas gastando lo mínimo, de modo que todas queden conectadas (directa o indirectamente). Notemos que sobran las aristas que cierran ciclos, y que conviene empezar por las más baratas.

## Concepto

**Kruskal** es voraz:

1. Ordenamos las aristas por peso, de menor a mayor.
2. Las recorremos. Si la arista une dos grupos distintos (lo comprobamos con un [DSU](dsu.md)), la tomamos y unimos los grupos. Si no, la descartamos (cerraría un ciclo).
3. Al final, si tomamos $n - 1$ aristas, el grafo es conexo y tenemos el MST. Si no, **no se puede conectar**.

Complejidad: $O(m \log m)$, dominado por el ordenamiento.

## Ejemplo resuelto

**Problema.** Hay $n$ ciudades y $m$ posibles caminos con su costo. Imprima el costo mínimo para conectar todas las ciudades, o `IMPOSSIBLE`.

```cpp
#include <bits/stdc++.h>
using namespace std;

struct DSU {
    vector<int> p, sz;
    DSU(int n) : p(n + 1), sz(n + 1, 1) { iota(p.begin(), p.end(), 0); }
    int find(int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) swap(a, b);
        p[b] = a;
        sz[a] += sz[b];
        return true;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<array<long long, 3>> aristas(m);   // {peso, a, b}
    for (auto &e : aristas) cin >> e[1] >> e[2] >> e[0];
    sort(aristas.begin(), aristas.end());

    DSU d(n);
    long long costo = 0;
    int usadas = 0;
    for (auto &e : aristas) {
        if (d.unite((int)e[1], (int)e[2])) {
            costo += e[0];
            usadas++;
        }
    }
    if (usadas == n - 1) cout << costo << "\n";
    else cout << "IMPOSSIBLE\n";
    return 0;
}
```

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Building Roads](https://cses.fi/problemset/task/1666) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Misha and Changing Handles](https://codeforces.com/problemset/problem/501/B) | Codeforces 501B | 1100 | estructuras de datos, DSU, strings <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Books Exchange (hard version)](https://codeforces.com/problemset/problem/1249/B2) | Codeforces 1249B2 | 1300 | DFS, DSU, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Road Reparation](https://cses.fi/problemset/task/1675) | CSES | n/d | es el ejemplo. |
| <input type="checkbox" disabled> | Medio | [Road Construction](https://cses.fi/problemset/task/1676) | CSES | n/d | DSU sin ordenar aristas (ver [DSU](dsu.md)). |
| <input type="checkbox" disabled> | Medio | [Knight Tournament](https://codeforces.com/problemset/problem/356/A) | Codeforces 356A | 1500 | estructuras de datos, DSU <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Make It Connected](https://codeforces.com/problemset/problem/1095/F) | Codeforces 1095F | 1900 | DSU, grafos, voraz |
| <input type="checkbox" disabled> | Difícil | [Road Reform](https://codeforces.com/problemset/problem/1468/J) | Codeforces 1468J | 1800 | DSU, grafos, voraz |
| <input type="checkbox" disabled> | Difícil | [Gift](https://codeforces.com/problemset/problem/76/A) | Codeforces 76A | 2200 | DSU, grafos, ordenamiento, árboles |
| <input type="checkbox" disabled> | Muy difícil | [MST Company](https://codeforces.com/problemset/problem/125/E) | Codeforces 125E | 2400 | búsqueda binaria, grafos |
| <input type="checkbox" disabled> | Muy difícil | [Edges in MST](https://codeforces.com/problemset/problem/160/D) | Codeforces 160D | 2300 | DFS, DSU, grafos, ordenamiento |
| <input type="checkbox" disabled> | Muy difícil | [Envy](https://codeforces.com/problemset/problem/891/C) | Codeforces 891C | 2300 | estructuras de datos, DSU, grafos |

## Errores comunes

- Olvidar la comprobación final de $n - 1$ aristas cuando el grafo puede no ser conexo.
- Usar `int` para el costo total (puede pasar de $2 \times 10^9$).
- Ordenar por el nodo en lugar de por el peso: pongamos el peso primero en la tupla.
