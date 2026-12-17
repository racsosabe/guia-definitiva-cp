---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "DS5, AL3a"
---

# Conectividad: componentes fuertes y puentes

!!! abstract "En una frase"
    Dos preguntas sobre qué tan "unido" está un grafo: en uno **dirigido**, qué nodos se alcanzan entre sí (componentes fuertemente conexas); en uno **no dirigido**, qué aristas y nodos lo desconectarían si se quitan (puentes y puntos de articulación).

## Qué cubre

- Componentes fuertemente conexas (SCC) con el algoritmo de Kosaraju.
- Puentes y puntos de articulación con el *lowlink*.
- Cuándo sirve cada uno.

## Intuición

- En un grafo **dirigido**, dos nodos están en la misma **componente fuertemente conexa** si cada uno puede llegar al otro. Es como un grupo de ciudades donde siempre podemos ir y volver. Si "colapsamos" cada grupo en un solo nodo, nos queda un grafo sin ciclos (un DAG), con el que podemos hacer [orden topológico](../nivel-2/orden-topologico.md) o DP.
- En un grafo **no dirigido**, un **puente** es una arista que, si se quita, aumenta el número de componentes: el único puente entre dos regiones. Un **punto de articulación** es un nodo con esa misma propiedad.

## Concepto

**Kosaraju (SCC).**

1. Hacemos un DFS en el grafo original y anotamos los nodos **en el orden en que terminan** (cuando se acaba de visitar todo lo que se alcanza desde ellos).
2. Construimos el grafo **invertido** (todas las aristas al revés).
3. Recorremos los nodos en el orden **inverso** de terminación. Cada DFS que empezamos en un nodo sin visitar, sobre el grafo invertido, recorre exactamente **una** componente.

Cuesta $O(n + m)$.

**Puentes y puntos de articulación (*lowlink*).** En un DFS, `tin[v]` es el momento en que llegamos a $v$, y `low[v]` es el menor `tin` al que se puede llegar desde el subárbol de $v$ usando a lo sumo **una** arista que no sea del árbol del DFS. Sea $u$ el hijo de $v$ en el DFS:

- La arista $(v, u)$ es un **puente** si `low[u] > tin[v]` (desde $u$ no se puede volver a $v$ ni a un ancestro sin esa arista).
- $v$ es un **punto de articulación** si algún hijo $u$ cumple `low[u] >= tin[v]`; el nodo raíz lo es solo si tiene dos o más hijos en el DFS.

Cuesta $O(n + m)$.

!!! warning "La recursión puede desbordar la pila"
    Estos programas usan DFS recursivo, que es lo más claro. Con $n = 10^5$ nodos en cadena, el límite de pila del juez puede no alcanzar. Si el límite es ajustado, reescribamos el DFS con una pila propia.

## Ejemplo resuelto 1: SCC con Kosaraju

**Problema.** Dado un grafo dirigido, imprima cuántas componentes fuertemente conexas tiene y a cuál pertenece cada nodo.

```cpp
#include <bits/stdc++.h>
using namespace std;

int n, m;
vector<vector<int>> g, gr;
vector<bool> vis;
vector<int> orden, comp;

void dfs1(int u) {
    vis[u] = true;
    for (int v : g[u]) if (!vis[v]) dfs1(v);
    orden.push_back(u);                      // u termina: se anota
}

void dfs2(int u, int c) {
    comp[u] = c;
    for (int v : gr[u]) if (comp[v] == 0) dfs2(v, c);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cin >> n >> m;
    g.assign(n + 1, {});
    gr.assign(n + 1, {});
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        g[a].push_back(b);
        gr[b].push_back(a);
    }

    vis.assign(n + 1, false);
    comp.assign(n + 1, 0);
    for (int u = 1; u <= n; u++) if (!vis[u]) dfs1(u);

    int cuenta = 0;
    for (int i = n - 1; i >= 0; i--) {
        int u = orden[i];
        if (comp[u] == 0) dfs2(u, ++cuenta);
    }

    cout << cuenta << "\n";
    for (int u = 1; u <= n; u++) cout << comp[u] << (u < n ? " " : "\n");
    return 0;
}
```

Con `5 6` y las aristas `1 2`, `2 3`, `3 1`, `3 4`, `4 5`, `5 4`, el programa imprime `2` y luego `1 1 1 2 2`: los nodos $\{1, 2, 3\}$ forman una componente y $\{4, 5\}$ otra. Complejidad: $O(n + m)$.

## Ejemplo resuelto 2: puentes y puntos de articulación

**Problema.** Dado un grafo no dirigido, imprima cuántos puentes y cuántos puntos de articulación tiene.

```cpp
#include <bits/stdc++.h>
using namespace std;

int n, m, reloj = 0;
vector<vector<pair<int, int>>> g;       // (vecino, id de la arista)
vector<int> tin, low;
int puentes = 0;
vector<bool> articulacion;

void dfs(int v, int arista_padre) {
    tin[v] = low[v] = ++reloj;
    int hijos = 0;
    for (auto [u, id] : g[v]) {
        if (id == arista_padre) continue;             // no regresar por la misma arista
        if (tin[u]) {
            low[v] = min(low[v], tin[u]);             // arista hacia atrás
        } else {
            dfs(u, id);
            hijos++;
            low[v] = min(low[v], low[u]);
            if (low[u] > tin[v]) puentes++;
            if (arista_padre != -1 && low[u] >= tin[v]) articulacion[v] = true;
        }
    }
    if (arista_padre == -1 && hijos >= 2) articulacion[v] = true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cin >> n >> m;
    g.assign(n + 1, {});
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        g[a].push_back({b, i});
        g[b].push_back({a, i});
    }

    tin.assign(n + 1, 0);
    low.assign(n + 1, 0);
    articulacion.assign(n + 1, false);
    for (int v = 1; v <= n; v++) if (!tin[v]) dfs(v, -1);

    int puntos = count(articulacion.begin(), articulacion.end(), true);
    cout << puentes << " " << puntos << "\n";
    return 0;
}
```

Con `5 5` y las aristas `1 2`, `2 3`, `3 1`, `3 4`, `4 5`, el programa imprime `2 2`: los puentes son `3 4` y `4 5`, y los puntos de articulación son los nodos 3 y 4. Con un ciclo de 4 nodos imprime `0 0`. Complejidad: $O(n + m)$.

Usamos el **id de la arista** (y no el nodo padre) para no regresar por la misma arista, y así funcione bien con aristas repetidas entre dos nodos.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Cyclic Components](https://codeforces.com/problemset/problem/977/E) | Codeforces 977E | 1500 | DFS, DSU, grafos |
| <input type="checkbox" disabled> | Fácil | [Strongly Connected City](https://codeforces.com/problemset/problem/475/B) | Codeforces 475B | 1400 | fuerza bruta, DFS, grafos, implementación |
| <input type="checkbox" disabled> | Fácil | [NP-Hard Problem](https://codeforces.com/problemset/problem/687/A) | Codeforces 687A | 1500 | DFS, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Flight Routes Check](https://cses.fi/problemset/task/1682) | CSES | n/d | ¿se puede ir de cualquier ciudad a cualquier otra? (una sola SCC). |
| <input type="checkbox" disabled> | Medio | [Planets and Kingdoms](https://cses.fi/problemset/task/1683) | CSES | n/d | es el primer ejemplo. |
| <input type="checkbox" disabled> | Medio | [Longest Simple Cycle](https://codeforces.com/problemset/problem/1476/C) | Codeforces 1476C | 1600 | DP, grafos, voraz |
| <input type="checkbox" disabled> | Difícil | [Bertown roads](https://codeforces.com/problemset/problem/118/E) | Codeforces 118E | 2000 | DFS, grafos |
| <input type="checkbox" disabled> | Difícil | [Cycle](https://codeforces.com/problemset/problem/117/C) | Codeforces 117C | 2000 | DFS, grafos |
| <input type="checkbox" disabled> | Difícil | [Connected Components?](https://codeforces.com/problemset/problem/920/E) | Codeforces 920E | 2100 | estructuras de datos, DFS, DSU, grafos |
| <input type="checkbox" disabled> | Muy difícil | [Necessary Roads](https://cses.fi/problemset/task/2076) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Necessary Cities](https://cses.fi/problemset/task/2077) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Sergey's problem](https://codeforces.com/problemset/problem/1019/C) | Codeforces 1019C | 3000 | constructivo, grafos <!-- sugerido por etiquetas: revisar --> |

**Para pensar**

- [ ] colapsar las SCC y resolver una DP sobre el DAG resultante (ver [Orden topológico](../nivel-2/orden-topologico.md)).

## Errores comunes

- Recorrer en el segundo paso de Kosaraju en el orden de terminación en vez del **inverso**.
- Olvidar invertir las aristas en el segundo DFS.
- En puentes: comparar con `>=` en vez de `>`, que cuenta aristas que no lo son.
- En puntos de articulación: olvidar tratar la **raíz** aparte.
- Usar el nodo padre en vez del id de la arista cuando hay **aristas repetidas**.
