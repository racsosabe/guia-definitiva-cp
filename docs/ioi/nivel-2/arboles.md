---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "DS5, AL3a"
---

# Árboles: raíz, subárboles y diámetro

!!! abstract "En una frase"
    Un árbol es un grafo conexo sin ciclos. Al elegir una raíz, cada nodo tiene un padre, y casi todo se resuelve calculando algo para cada **subárbol**.

## Qué cubre

- Vocabulario: raíz, padre, hijos, hojas, profundidad, subárbol.
- Tamaño de cada subárbol.
- El **diámetro** del árbol (el camino más largo).
- Recorridos en preorden y postorden.

## Intuición

Pensemos en un organigrama: hay un jefe supremo (la raíz), y cada persona tiene un único jefe directo (su padre). Un **subárbol** es una persona con todos los que están debajo de ella.

## Concepto

- Un árbol de $n$ nodos tiene $n - 1$ aristas, y entre dos nodos hay **un único camino**.
- **Profundidad** de un nodo: cuántas aristas hay hasta la raíz. **Hoja:** nodo sin hijos.
- **Preorden:** visitamos el nodo y luego sus hijos. **Postorden:** visitamos primero los hijos y luego el nodo. El postorden es el orden natural para calcular cosas de un subárbol: cuando llegamos al nodo, ya tenemos lo de sus hijos.
- **Diámetro:** la mayor distancia entre dos nodos. **Truco de las dos búsquedas:** hacemos un BFS desde cualquier nodo y tomamos el más lejano, $u$. Luego hacemos otro BFS desde $u$: la distancia al nodo más lejano es el diámetro.

Para evitar la recursión profunda (un árbol puede ser una cadena de $2 \times 10^5$ nodos), podemos hacer todo con un BFS: guardamos el **orden en que se visitan** los nodos, y para el postorden nos basta recorrer ese orden **al revés**.

## Ejemplo resuelto

**Problema.** Dado un árbol de $n$ nodos con raíz en el nodo 1, imprima (1) el tamaño del subárbol de cada nodo y (2) el diámetro del árbol. ($n \le 2 \times 10^5$)

```cpp
#include <bits/stdc++.h>
using namespace std;

int n;
vector<vector<int>> g;

// BFS desde s: devuelve distancias; ord recibe el orden de visita, padre el padre de cada nodo
vector<int> bfs(int s, vector<int> &ord, vector<int> &padre) {
    vector<int> dist(n + 1, -1);
    queue<int> q;
    q.push(s);
    dist[s] = 0;
    padre[s] = 0;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        ord.push_back(u);
        for (int v : g[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                padre[v] = u;
                q.push(v);
            }
        }
    }
    return dist;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cin >> n;
    g.assign(n + 1, {});
    for (int i = 0; i < n - 1; i++) {
        int a, b;
        cin >> a >> b;
        g[a].push_back(b);
        g[b].push_back(a);
    }

    // (1) Tamaños de subárbol, con raíz en 1: recorremos el orden del BFS al revés
    vector<int> ord, padre(n + 1), tam(n + 1, 1);
    bfs(1, ord, padre);
    for (int i = n - 1; i >= 1; i--) {
        int v = ord[i];
        tam[padre[v]] += tam[v];
    }
    for (int v = 1; v <= n; v++) cout << tam[v] << (v < n ? " " : "\n");

    // (2) Diámetro con dos BFS
    vector<int> ord1, padre1(n + 1), ord2, padre2(n + 1);
    vector<int> d1 = bfs(1, ord1, padre1);
    int u = max_element(d1.begin() + 1, d1.end()) - d1.begin();    // el nodo más lejano de 1
    vector<int> d2 = bfs(u, ord2, padre2);
    cout << *max_element(d2.begin() + 1, d2.end()) << "\n";
    return 0;
}
```

Para `5` nodos y las aristas `1 2`, `1 3`, `3 4`, `3 5`, el programa imprime `5 1 3 1 1` y luego `3` (el camino $2 - 1 - 3 - 4$ tiene 3 aristas). Complejidad: $O(n)$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Subordinates](https://cses.fi/problemset/task/1674) | CSES | n/d | tamaño del subárbol de cada nodo (el primer resultado del ejemplo). |
| <input type="checkbox" disabled> | Fácil | [Party](https://codeforces.com/problemset/problem/115/A) | Codeforces 115A | 900 | DFS, grafos, árboles |
| <input type="checkbox" disabled> | Fácil | [Vertical Paths](https://codeforces.com/problemset/problem/1675/D) | Codeforces 1675D | 1300 | grafos, implementación, árboles |
| <input type="checkbox" disabled> | Medio | [Tree Diameter](https://cses.fi/problemset/task/1131) | CSES | n/d | el segundo resultado del ejemplo. |
| <input type="checkbox" disabled> | Medio | [Tree Distances I](https://cses.fi/problemset/task/1132) | CSES | n/d | para cada nodo, la distancia al nodo más lejano. Pista: usa los extremos del diámetro. |
| <input type="checkbox" disabled> | Medio | [Kefa and Park](https://codeforces.com/problemset/problem/580/C) | Codeforces 580C | 1500 | DFS, grafos, árboles |
| <input type="checkbox" disabled> | Difícil | [Tree Matching](https://cses.fi/problemset/task/1130) | CSES | n/d | el máximo de aristas sin nodos en común (voraz desde las hojas). |
| <input type="checkbox" disabled> | Difícil | [Tree Painting](https://codeforces.com/problemset/problem/1187/E) | Codeforces 1187E | 2100 | DFS, DP, árboles |
| <input type="checkbox" disabled> | Difícil | [Distance in Tree](https://codeforces.com/problemset/problem/161/D) | Codeforces 161D | 1800 | DFS, DP, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Lomsat gelral](https://codeforces.com/problemset/problem/600/E) | Codeforces 600E | 2300 | estructuras de datos, DFS, DSU, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Road Improvement](https://codeforces.com/problemset/problem/543/D) | Codeforces 543D | 2300 | DP, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Tree and Queries](https://codeforces.com/problemset/problem/375/D) | Codeforces 375D | 2400 | estructuras de datos, DFS, árboles <!-- sugerido por etiquetas: revisar --> |

## Errores comunes

- Usar DFS recursivo en un árbol con forma de cadena de $2 \times 10^5$ nodos: puede desbordar la pila.
- Confundir "padre" con "vecino": en un árbol sin dirección, al recorrer los vecinos de $u$ tenemos que **ignorar al padre**.
- Olvidar que el diámetro se mide en **aristas** (si el problema lo pide en nodos, sumemos 1).
- Contar $n$ aristas en vez de $n - 1$ al leer la entrada.
