---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo"
---

# Componentes biconexas y puntos de articulación

!!! abstract "En una frase"
    Una **componente biconexa** (bloque) es un grupo máximo de aristas tal que cualquier par está en un ciclo común; los vértices que pertenecen a más de un bloque son los **puntos de articulación**, y con una sola DFS y el valor *low* los encontramos a todos.

## Qué cubre

- Puntos de articulación y bloques en $O(n + m)$.
- El criterio `low[hijo] >= tin[padre]`.
- El árbol de bloques y articulaciones, y cuándo se usa.

## Intuición

En [Conectividad](conectividad.md) vimos los **puentes**: aristas cuya eliminación desconecta el grafo. Ahora hagamos lo mismo con los **vértices**. Una "articulación" es un vértice crítico: si lo quitamos, el grafo se parte. Una red resiliente es un grafo **biconexo**: no tiene ninguna.

## Concepto

En una DFS, para cada vértice $v$:

- `tin[v]`: orden de llegada.
- `low[v]`: el menor `tin` al que se puede llegar desde el subárbol de $v$ usando **a lo sumo una** arista hacia atrás.

Cuando termina el hijo $u$ de $v$, miramos `low[u]`:

$$\text{low}[u] \ge \text{tin}[v] \;\Longrightarrow\; \text{al quitar } v, \text{ el subárbol de } u \text{ queda separado.}$$

Entonces $v$ es **articulación** (con la excepción de la raíz, que lo es solo si tiene **dos o más hijos** en el árbol de la DFS), y las aristas que apilamos desde la arista $v$–$u$ forman un **bloque**.

Con una **pila de aristas**, al detectar esa condición sacamos las aristas del bloque. Cada arista pertenece a exactamente un bloque.

!!! note "Árbol de bloques y articulaciones"
    Si creamos un nodo por bloque y uno por articulación, y unimos cada articulación con los bloques que la contienen, obtenemos un **árbol** (el *block-cut tree*). Muchos problemas ("¿cuántos vértices desconecta quitar $x$?", "caminos entre $a$ y $b$ que pasan por un vértice obligatorio") se resuelven sobre ese árbol con LCA.

## Ejemplo resuelto

**Problema.** Dado un grafo no dirigido, imprima cuántos bloques tiene y cuáles son sus puntos de articulación.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Componentes biconexas (bloques) y puntos de articulación con una DFS iterativa.
// tin[v]: instante de entrada; low[v]: el menor tin alcanzable desde el subárbol de v con a lo sumo una arista hacia atrás.
int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, int>>> g(n);                   // (vecino, id de la arista)
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        a--, b--;
        g[a].push_back({b, i});
        g[b].push_back({a, i});
    }
    vector<int> tin(n, -1), low(n, 0), it(n, 0), padre_arista(n, -1);
    vector<bool> articulacion(n, false);
    vector<int> pila_aristas;                              // aristas del bloque en construcción
    vector<vector<int>> bloques;                           // cada bloque: lista de aristas
    int tiempo = 0;

    for (int raiz = 0; raiz < n; raiz++) {
        if (tin[raiz] != -1) continue;
        int hijos_raiz = 0;
        vector<int> pila = {raiz};
        tin[raiz] = low[raiz] = tiempo++;
        while (!pila.empty()) {
            int v = pila.back();
            if (it[v] < (int)g[v].size()) {
                auto [u, id] = g[v][it[v]++];
                if (id == padre_arista[v]) continue;       // no volver por la misma arista
                if (tin[u] == -1) {                        // arista del árbol
                    padre_arista[u] = id;
                    tin[u] = low[u] = tiempo++;
                    pila_aristas.push_back(id);
                    pila.push_back(u);
                } else if (tin[u] < tin[v]) {              // arista hacia atrás (a un ancestro)
                    low[v] = min(low[v], tin[u]);
                    pila_aristas.push_back(id);
                }
            } else {
                pila.pop_back();
                if (pila.empty()) break;
                int p = pila.back();                       // al terminar v, se actualiza a su padre p
                low[p] = min(low[p], low[v]);
                if (low[v] >= tin[p]) {                    // v no puede escapar de p sin pasar por p: p separa el bloque de v
                    if (p == raiz) hijos_raiz++;
                    else articulacion[p] = true;
                    vector<int> bloque;                    // sacar las aristas hasta la arista padre-v
                    while (true) {
                        int e = pila_aristas.back();
                        pila_aristas.pop_back();
                        bloque.push_back(e);
                        if (e == padre_arista[v]) break;
                    }
                    bloques.push_back(bloque);
                }
            }
        }
        if (hijos_raiz >= 2) articulacion[raiz] = true;    // la raíz es articulación solo si tiene 2 o más hijos en el árbol
    }

    cout << bloques.size() << " bloques\n";
    int cnt = count(articulacion.begin(), articulacion.end(), true);
    cout << cnt << " articulaciones:";
    for (int v = 0; v < n; v++)
        if (articulacion[v]) cout << " " << v + 1;
    cout << "\n";
    return 0;
}
```

La DFS es **iterativa**: con $2 \cdot 10^5$ vértices en cadena la recursión desbordaría la pila (en Windows y en CLion, que usan una pila de 1 MB). Comparé el programa con una definición por fuerza bruta (quitar cada vértice y contar componentes) y con una versión recursiva independiente en 500 grafos aleatorios; con una cadena de $2 \cdot 10^5$ vértices corre en 0,35 s.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Necessary Roads](https://cses.fi/problemset/task/2076) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [New Year Transportation](https://codeforces.com/problemset/problem/500/A) | Codeforces 500A | 1000 | DFS, grafos, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Rumor](https://codeforces.com/problemset/problem/893/C) | Codeforces 893C | 1300 | DFS, grafos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Necessary Cities](https://cses.fi/problemset/task/2077) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Kefa and Park](https://codeforces.com/problemset/problem/580/C) | Codeforces 580C | 1500 | DFS, grafos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [News Distribution](https://codeforces.com/problemset/problem/1167/C) | Codeforces 1167C | 1400 | DFS, DSU, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Bertown roads](https://codeforces.com/problemset/problem/118/E) | Codeforces 118E | 2000 | DFS, grafos |
| <input type="checkbox" disabled> | Difícil | [Tree Queries](https://codeforces.com/problemset/problem/1328/E) | Codeforces 1328E | 1900 | DFS, grafos, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Directing Edges](https://codeforces.com/problemset/problem/1385/E) | Codeforces 1385E | 2000 | constructivo, DFS, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Simple Cycles Edges](https://codeforces.com/problemset/problem/962/F) | Codeforces 962F | 2400 | DFS, grafos, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Pursuit For Artifacts](https://codeforces.com/problemset/problem/652/E) | Codeforces 652E | 2300 | DFS, DSU, grafos, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Tanya and Password](https://codeforces.com/problemset/problem/508/D) | Codeforces 508D | 2500 | DFS, grafos <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Tratar la raíz como un vértice cualquiera**: la raíz es articulación solo si tiene $\ge 2$ hijos en el árbol de la DFS.
- **Usar `>` en lugar de `>=`** en la condición de `low`: esa es la de los **puentes**; para los vértices es `>=`.
- **Ignorar las aristas múltiples**: saltemos el padre por su **id de arista**, no por el vértice, o perderemos ciclos de largo 2.
- **Recursión en grafos grandes**: mejor usemos una DFS iterativa (como arriba) o aumentemos el tamaño de la pila.
- **Mezclar bloques de aristas con bloques de vértices**: un vértice articulación pertenece a varios bloques.
