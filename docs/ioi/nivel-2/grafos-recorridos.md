---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "DS5, AL3a, AL3b"
---

# Grafos: representación y recorridos (BFS y DFS)

!!! abstract "En una frase"
    Modelamos relaciones (ciudades y caminos, amigos, casillas) como un grafo y lo recorremos para responder preguntas de conexión y distancia.

## Qué cubre

- Qué es un grafo: nodos y aristas.
- Lista de adyacencia.
- **DFS** (búsqueda en profundidad) y **BFS** (búsqueda en anchura).
- Componentes conexas y distancias sin pesos.
- Grafos **bipartitos** y cómo reconocerlos con un recorrido.

## Intuición

Un grafo son **puntos** (nodos) unidos por **líneas** (aristas). Preguntas típicas: ¿se puede llegar de A a B?, ¿cuál es la menor cantidad de pasos?, ¿cuántos grupos separados hay?

- **DFS** se mete lo más profundo que puede antes de volver (como explorar un laberinto con una mano en la pared).
- **BFS** explora por capas: primero los vecinos, luego los vecinos de los vecinos. Por eso encuentra el camino con **menos aristas**.

## Concepto

**Lista de adyacencia:** para cada nodo, guardamos el vector de sus vecinos. Ocupa $O(n + m)$ y recorrer todo el grafo cuesta $O(n + m)$.

```cpp
vector<vector<int>> g(n + 1);
g[a].push_back(b);
g[b].push_back(a);   // solo si el grafo es no dirigido
```

**DFS recursivo:**

```cpp
void dfs(int u) {
    vis[u] = true;
    for (int v : g[u])
        if (!vis[v]) dfs(v);
}
```

**BFS con distancias:**

```cpp
vector<int> dist(n + 1, -1);
queue<int> q;
dist[s] = 0;
q.push(s);
while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : g[u])
        if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            q.push(v);
        }
}
```

## Ejemplo resuelto

**Problema.** Hay $n$ ciudades y $m$ caminos de doble sentido. ¿Cuántos grupos de ciudades conectadas hay (componentes conexas)?

**Idea.** Recorremos las ciudades; cada vez que encontramos una sin visitar, empezamos un BFS desde ella (marcamos todo su grupo) y sumamos 1.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n + 1);
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        g[a].push_back(b);
        g[b].push_back(a);
    }

    vector<bool> vis(n + 1, false);
    int grupos = 0;
    for (int s = 1; s <= n; s++) {
        if (vis[s]) continue;
        grupos++;
        queue<int> q;
        q.push(s);
        vis[s] = true;
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (int v : g[u])
                if (!vis[v]) {
                    vis[v] = true;
                    q.push(v);
                }
        }
    }
    cout << grupos << "\n";
    return 0;
}
```

Complejidad: $O(n + m)$. Si necesitamos unir los grupos, hacen falta `grupos - 1` caminos nuevos.

## Grafos bipartitos

Un grafo es **bipartito** si sus vértices se pueden repartir en **dos bandos** de modo que **toda arista une vértices de bandos distintos**. Ejemplos: alumnos y cursos, personas y trabajos, o los equipos de un torneo donde nadie juega contra su propio bando.

Un grafo es bipartito **si y solo si no tiene ciclos de largo impar**. Para comprobarlo, recorremos con BFS y **coloreamos**: el vértice inicial lleva el color 0, y cada vecino sin visitar recibe el color contrario. Si en algún momento una arista une dos vértices del mismo color, hay un ciclo impar y el grafo no es bipartito.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    vector<vector<int>> g(n + 1);
    for (int i = 0; i < m; i++) {
        int a, b;
        scanf("%d %d", &a, &b);
        g[a].push_back(b);
        g[b].push_back(a);
    }

    vector<int> color(n + 1, -1);                  // -1 = sin visitar, 0 y 1 = los dos bandos
    for (int s = 1; s <= n; s++) {
        if (color[s] != -1) continue;
        color[s] = 0;
        queue<int> q;
        q.push(s);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (int v : g[u]) {
                if (color[v] == -1) {
                    color[v] = 1 - color[u];       // el vecino va al bando contrario
                    q.push(v);
                } else if (color[v] == color[u]) { // dos vecinos en el mismo bando: hay un ciclo impar
                    printf("IMPOSIBLE\n");
                    return 0;
                }
            }
        }
    }
    for (int v = 1; v <= n; v++) printf("%d ", color[v] + 1);
    printf("\n");
    return 0;
}
```

Para un triángulo (`3 3`, con aristas `1 2`, `2 3`, `3 1`), el programa imprime `IMPOSIBLE`. Para una cadena `1-2-3`, imprime `1 2 1`. El costo es $O(n + m)$. Los grafos bipartitos son la entrada del [emparejamiento máximo](../nivel-3/flujo-matching.md).

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Counting Rooms](https://cses.fi/problemset/task/1192) | CSES | n/d | componentes conexas en una cuadrícula. |
| <input type="checkbox" disabled> | Fácil | [Building Roads](https://cses.fi/problemset/task/1666) | CSES | n/d | es el ejemplo de arriba, imprimiendo los caminos a añadir. |
| <input type="checkbox" disabled> | Fácil | [New Year Transportation](https://codeforces.com/problemset/problem/500/A) | Codeforces 500A | 1000 | DFS, grafos, implementación |
| <input type="checkbox" disabled> | Medio | [Message Route](https://cses.fi/problemset/task/1667) | CSES | n/d | camino más corto sin pesos (BFS) con reconstrucción. |
| <input type="checkbox" disabled> | Medio | [Building Teams](https://cses.fi/problemset/task/1668) | CSES | n/d | colorear el grafo con dos colores. |
| <input type="checkbox" disabled> | Medio | [Learning Languages](https://codeforces.com/problemset/problem/277/A) | Codeforces 277A | 1400 | DFS, DSU |
| <input type="checkbox" disabled> | Difícil | [Round Trip](https://cses.fi/problemset/task/1669) | CSES | n/d | encontrar un ciclo. |
| <input type="checkbox" disabled> | Difícil | [Ice Cave](https://codeforces.com/problemset/problem/540/C) | Codeforces 540C | 2000 | DFS |
| <input type="checkbox" disabled> | Difícil | [Tree Queries](https://codeforces.com/problemset/problem/1328/E) | Codeforces 1328E | 1900 | DFS, grafos, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Tourist Reform](https://codeforces.com/problemset/problem/732/F) | Codeforces 732F | 2300 | DFS, grafos |
| <input type="checkbox" disabled> | Muy difícil | [Tanya and Password](https://codeforces.com/problemset/problem/508/D) | Codeforces 508D | 2500 | DFS, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Graph Cutting](https://codeforces.com/problemset/problem/405/E) | Codeforces 405E | 2300 | DFS, grafos <!-- sugerido por etiquetas: revisar --> |

## Errores comunes

- DFS recursivo con $2 \times 10^5$ nodos en cadena: puede desbordar la pila. Usemos BFS o un DFS con pila propia.
- Olvidar la arista de vuelta en un grafo no dirigido.
- Marcar el nodo como visitado **al sacarlo** de la cola en vez de **al meterlo**: el BFS se vuelve lento, aunque la respuesta siga siendo correcta.
- Indexar nodos de 1 a $n$ con un vector de tamaño $n$ (falta una posición).
