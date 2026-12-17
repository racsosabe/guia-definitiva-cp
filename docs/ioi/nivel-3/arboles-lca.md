---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "DS5, AL3b"
---

# Árboles y ancestro común (LCA)

!!! abstract "En una frase"
    Un árbol es un grafo conexo sin ciclos; con una sola preparación podemos subir por él en saltos de potencia de dos y responder preguntas de ancestros en $O(\log n)$.

## Qué cubre

- Raíz, padre, hijos, profundidad y tamaño de subárbol.
- Recorridos sobre árboles.
- *Binary lifting* y ancestro común más bajo (LCA).
- Distancia entre dos nodos.

## Concepto

Un árbol de $n$ nodos tiene $n - 1$ aristas, y entre dos nodos hay **un único camino**. Al elegir una raíz, cada nodo (salvo ella) tiene un **padre**.

**Binary lifting.** Guardamos `up[k][v]` = el ancestro de $v$ que está $2^k$ pasos arriba:

- `up[0][v]` = padre de $v$.
- `up[k][v] = up[k-1][ up[k-1][v] ]`.

Con eso podemos subir cualquier cantidad de pasos en $O(\log n)$.

**LCA(a, b)** (el ancestro común más bajo):

1. Subimos el nodo más profundo hasta igualar profundidades.
2. Si ya coinciden, ese es el LCA.
3. Si no, subimos ambos a la vez con los saltos más grandes que **no** los junten. El LCA es el padre de cualquiera de los dos.

**Distancia** entre $a$ y $b$: `prof[a] + prof[b] - 2 · prof[LCA(a, b)]`.

## Ejemplo resuelto

**Problema.** Una empresa tiene $n$ empleados; el empleado 1 es el jefe supremo y cada otro empleado $i$ tiene un jefe $e_i$. Responda $q$ consultas: ¿cuál es el jefe común más bajo de $a$ y $b$?

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    vector<vector<int>> hijos(n + 1);
    vector<int> padre(n + 1, 0);
    for (int i = 2; i <= n; i++) {
        cin >> padre[i];
        hijos[padre[i]].push_back(i);
    }

    int LOG = 1;
    while ((1 << LOG) <= n) LOG++;
    vector<vector<int>> up(LOG, vector<int>(n + 1, 0));   // el 0 hace de "más allá de la raíz"
    vector<int> prof(n + 1, 0);

    // recorrido por niveles desde la raíz para calcular profundidades
    queue<int> cola;
    cola.push(1);
    up[0][1] = 0;
    while (!cola.empty()) {
        int u = cola.front(); cola.pop();
        for (int v : hijos[u]) {
            prof[v] = prof[u] + 1;
            up[0][v] = u;
            cola.push(v);
        }
    }
    for (int k = 1; k < LOG; k++)
        for (int v = 1; v <= n; v++)
            up[k][v] = up[k - 1][up[k - 1][v]];

    auto lca = [&](int a, int b) {
        if (prof[a] < prof[b]) swap(a, b);
        int dif = prof[a] - prof[b];
        for (int k = 0; k < LOG; k++)
            if (dif >> k & 1) a = up[k][a];
        if (a == b) return a;
        for (int k = LOG - 1; k >= 0; k--)
            if (up[k][a] != up[k][b]) {
                a = up[k][a];
                b = up[k][b];
            }
        return up[0][a];
    };

    while (q--) {
        int a, b;
        cin >> a >> b;
        cout << lca(a, b) << "\n";
    }
    return 0;
}
```

Preparación: $O(n \log n)$. Cada consulta: $O(\log n)$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Subordinates](https://cses.fi/problemset/task/1674) | CSES | n/d | tamaño del subárbol de cada nodo. |
| <input type="checkbox" disabled> | Fácil | [Vertical Paths](https://codeforces.com/problemset/problem/1675/D) | Codeforces 1675D | 1300 | grafos, implementación, árboles |
| <input type="checkbox" disabled> | Fácil | [Ehab and Path-etic MEXs](https://codeforces.com/problemset/problem/1325/C) | Codeforces 1325C | 1500 | constructivo, DFS, voraz, árboles |
| <input type="checkbox" disabled> | Medio | [Tree Diameter](https://cses.fi/problemset/task/1131) | CSES | n/d | el camino más largo de un árbol. |
| <input type="checkbox" disabled> | Medio | [Company Queries I](https://cses.fi/problemset/task/1687) | CSES | n/d | el ancestro a `k` pasos (solo binary lifting). |
| <input type="checkbox" disabled> | Medio | [Company Queries II](https://cses.fi/problemset/task/1688) | CSES | n/d | es el ejemplo (LCA). |
| <input type="checkbox" disabled> | Difícil | [Distance Queries](https://cses.fi/problemset/task/1135) | CSES | n/d | distancia entre dos nodos usando el LCA. |
| <input type="checkbox" disabled> | Difícil | [A and B and Lecture Rooms](https://codeforces.com/problemset/problem/519/E) | Codeforces 519E | 2100 | búsqueda binaria, estructuras de datos, DFS, DP, árboles |
| <input type="checkbox" disabled> | Difícil | [Passable Paths (hard version)](https://codeforces.com/problemset/problem/1702/G2) | Codeforces 1702G2 | 2000 | estructuras de datos, DFS, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Arpa’s letter-marked tree and Mehrdad’s Dokhtar-kosh paths](https://codeforces.com/problemset/problem/741/D) | Codeforces 741D | 2900 | estructuras de datos, DFS, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [You Are Given a Tree](https://codeforces.com/problemset/problem/1039/D) | Codeforces 1039D | 2800 | estructuras de datos, DP, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Close Vertices](https://codeforces.com/problemset/problem/293/E) | Codeforces 293E | 2700 | estructuras de datos, divide y vencerás, árboles <!-- sugerido por etiquetas: revisar --> |

## Errores comunes

- Calcular las profundidades con DFS recursivo en un árbol en forma de cadena: desborda la pila, así que mejor usemos un recorrido iterativo.
- Olvidar el nodo "0" como valor de seguridad al subir más allá de la raíz.
- Dimensionar `LOG` demasiado pequeño y no poder subir todos los pasos.
- Confundir el padre con el primer vecino cuando el árbol se da como lista de aristas sin dirección.
