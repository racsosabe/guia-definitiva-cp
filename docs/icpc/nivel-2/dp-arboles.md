---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo"
---

# DP en árboles y re-enraizamiento

!!! abstract "En una frase"
    En un árbol, la respuesta de un vértice suele depender de las respuestas de sus **hijos**; con un orden "hijos primero" calculamos todo en $O(n)$, y con **re-enraizamiento** obtenemos la respuesta para *cada* vértice como raíz sin repetir el trabajo.

## Qué cubre

- DP sobre el subárbol: conjunto independiente, diámetro, tamaños.
- Un orden de procesamiento **sin recursión** (BFS al revés).
- Re-enraizamiento (*rerooting*) con una segunda pasada.

## Intuición

Un árbol no tiene ciclos, así que, al enraizarlo, el subárbol de cada hijo es un **subproblema independiente**. Es como la DP de siempre, pero el orden de los estados nos lo da la estructura del árbol.

## Concepto

**Receta.** Enraizamos en un vértice y definimos `f[v]` como la respuesta del subárbol de $v$. Calculamos `f[v]` combinando los `f[u]` de los hijos. Para el orden, recorremos los vértices en **BFS** desde la raíz y los procesamos **del último al primero**, así cada hijo se procesa antes que su padre.

**Conjunto independiente de peso máximo** (sin dos vértices adyacentes): dos estados por vértice.

$$\text{tomar}[v] = w_v + \sum_{u} \text{no\_tomar}[u], \qquad \text{no\_tomar}[v] = \sum_{u} \max(\text{tomar}[u], \text{no\_tomar}[u])$$

### Re-enraizamiento

Para calcular, por ejemplo, la **suma de distancias desde cada vértice a todos los demás**:

1. Con raíz 0, calculamos `tam[v]` y `abajo[v]` = suma de distancias de $v$ a los vértices de su subárbol.
2. La respuesta de la raíz es `abajo[0]`.
3. Al mover la raíz de $p$ a su hijo $v$, los `tam[v]` vértices del subárbol de $v$ **se acercan** 1, y los otros $n - \text{tam}[v]$ **se alejan** 1.

$$\text{res}[v] = \text{res}[p] + (n - \text{tam}[v]) - \text{tam}[v] = \text{res}[p] + n - 2\,\text{tam}[v]$$

Cuando el cambio no es tan simple, el patrón es el siguiente: "respuesta de $v$ = combinación de las respuestas de sus hijos **y** de la información que viene desde su padre (el árbol sin el subárbol de $v$)".

## Ejemplo resuelto

**Problema.** Dado un árbol con pesos en los vértices, imprima el peso máximo de un conjunto de vértices sin dos adyacentes y, para cada vértice, la suma de las distancias a todos los demás.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

int main() {
    int n;
    cin >> n;
    vector<ll> peso(n);
    for (auto &x : peso) cin >> x;
    vector<vector<int>> g(n);
    for (int i = 0; i < n - 1; i++) {
        int a, b;
        cin >> a >> b;
        a--, b--;
        g[a].push_back(b);
        g[b].push_back(a);
    }
    // Orden por BFS desde la raíz 0: procesarlo al revés equivale a un recorrido "hijos antes que padre" sin recursión.
    vector<int> orden, padre(n, -1);
    orden.push_back(0);
    for (int i = 0; i < (int)orden.size(); i++) {
        int v = orden[i];
        for (int u : g[v])
            if (u != padre[v]) padre[u] = v, orden.push_back(u);
    }

    // 1) Conjunto independiente de peso máximo (sin dos vértices adyacentes):
    //    tomar[v] = mejor valor del subárbol si v SÍ se toma; no_tomar[v] = si NO se toma.
    vector<ll> tomar(n), no_tomar(n, 0);
    for (int i = n - 1; i >= 0; i--) {
        int v = orden[i];
        tomar[v] += peso[v];
        if (padre[v] != -1) {
            tomar[padre[v]] += no_tomar[v];
            no_tomar[padre[v]] += max(tomar[v], no_tomar[v]);
        }
    }
    cout << max(tomar[0], no_tomar[0]) << "\n";

    // 2) Re-enraizamiento: suma de distancias desde CADA vértice a todos los demás.
    vector<ll> tam(n, 1), hacia_abajo(n, 0), res(n, 0);
    for (int i = n - 1; i > 0; i--) {                      // sumas dentro del subárbol
        int v = orden[i], p = padre[v];
        tam[p] += tam[v];
        hacia_abajo[p] += hacia_abajo[v] + tam[v];
    }
    res[0] = hacia_abajo[0];
    for (int i = 1; i < n; i++) {                          // al pasar la raíz de p a v: los tam[v] vértices de v se acercan 1, los otros n - tam[v] se alejan 1
        int v = orden[i];
        res[v] = res[padre[v]] + n - 2 * tam[v];
    }
    for (int v = 0; v < n; v++) cout << res[v] << " \n"[v + 1 == n];
    return 0;
}
```

Comprobé el programa en 300 árboles aleatorios pequeños contra fuerza bruta (todos los subconjuntos y un BFS por vértice), y con una cadena de $2 \cdot 10^5$ vértices.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Tree Matching](https://cses.fi/problemset/task/1130) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Tree Diameter](https://cses.fi/problemset/task/1131) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Anji's Binary Tree](https://codeforces.com/problemset/problem/1900/C) | Codeforces 1900C | 1300 | DFS, DP, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Tree Distances II](https://cses.fi/problemset/task/1133) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Tree Distances I](https://cses.fi/problemset/task/1132) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Infected Tree](https://codeforces.com/problemset/problem/1689/C) | Codeforces 1689C | 1600 | DFS, DP, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Distance in Tree](https://codeforces.com/problemset/problem/161/D) | Codeforces 161D | 1800 | DFS, DP, árboles |
| <input type="checkbox" disabled> | Difícil | [Book of Evil](https://codeforces.com/problemset/problem/337/D) | Codeforces 337D | 2000 | DFS, divide y vencerás, DP, árboles |
| <input type="checkbox" disabled> | Difícil | [Tree Painting](https://codeforces.com/problemset/problem/1187/E) | Codeforces 1187E | 2100 | DFS, DP, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Up and Down the Tree](https://codeforces.com/problemset/problem/1065/F) | Codeforces 1065F | 2500 | DFS, DP, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Independent Set](https://codeforces.com/problemset/problem/1332/F) | Codeforces 1332F | 2500 | DFS, DP, árboles <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Distinctive Roots in a Tree](https://codeforces.com/problemset/problem/1467/E) | Codeforces 1467E | 2500 | estructuras de datos, DFS, DP, árboles <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Recursión en un árbol que parece una lista** ($n = 2 \cdot 10^5$): desborda la pila. Mejor usemos el orden BFS al revés.
- **Olvidar el padre** al recorrer los vecinos: recorremos una arista de vuelta y entramos en ciclo.
- **Re-enraizar sin la parte "que viene del padre"**: la respuesta de $v$ no depende solo de sus hijos.
- **Usar `int`** en sumas de distancias: llegan a $n^2 / 2$.
