---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "AL3a"
---

# Flujo máximo y emparejamiento bipartito

!!! abstract "En una frase"
    Mover la mayor cantidad posible de algo (agua, tráfico, datos) desde un origen hasta un destino por una red con capacidades, o emparejar al máximo dos grupos (por ejemplo, estudiantes con proyectos).

## Qué cubre

- Red de flujo: capacidad, flujo, grafo residual.
- Camino de aumento (*augmenting path*): Ford-Fulkerson y su variante con BFS.
- Dualidad flujo máximo y corte mínimo.
- Emparejamiento máximo en un grafo bipartito.

## Intuición

Pensemos en una red de tuberías: cada tubería aguanta una cantidad máxima, y queremos saber cuánta agua puede llegar a la ciudad (el **destino**) desde el embalse (el **origen**). Si encontramos **un camino con capacidad libre**, mandamos agua por él, y repetimos hasta que no quede ninguno.

La clave está en que a veces mandar agua por un camino **estorba** a otro mejor. Para poder arrepentirnos, por cada tubería existe una **arista inversa** que nos permite "devolver" agua.

## Concepto

- Cada arista $u \to v$ tiene una **capacidad** $c$. El **flujo máximo** es la mayor cantidad que sale del origen $s$ y llega al destino $t$, sin pasar la capacidad de ninguna arista y conservando lo que entra y sale de cada nodo intermedio.
- El **grafo residual** guarda, para cada arista, cuánta capacidad **queda** (hacia adelante) y cuánto flujo se puede **deshacer** (la arista inversa, que arranca en 0).
- **Ford-Fulkerson:** mientras exista un camino de $s$ a $t$ con capacidad residual positiva, lo empujamos por la mínima capacidad del camino. Cuesta $O(\lvert\text{flujo}\rvert \cdot m)$, que puede ser lento si el flujo es grande. **Edmonds-Karp** elige el camino con el **menor número de aristas** (con un BFS) y cuesta $O(n \cdot m^2)$, sin depender del valor del flujo.
- **Dualidad:** el flujo máximo es igual a la capacidad del **corte mínimo**: la menor suma de capacidades de aristas que, al quitarlas, separan $s$ de $t$.
- **Emparejamiento bipartito:** si los nodos se dividen en dos grupos (izquierda y derecha) y las aristas solo van entre grupos, un **emparejamiento** es un conjunto de aristas sin nodos repetidos. El máximo lo obtenemos con caminos de aumento: $O(V \cdot E)$.

## Ejemplo resuelto 1: flujo máximo (Edmonds-Karp)

**Problema.** Hay $n$ nodos y $m$ aristas dirigidas con capacidad. Calcule el flujo máximo del nodo 1 al nodo $n$.

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

struct Arista {
    int a, b;
    ll cap;                   // capacidad residual
};

int n, m;
vector<Arista> E;
vector<vector<int>> adj;      // índices de aristas; la inversa de la arista i es i ^ 1

void agregar(int a, int b, ll c) {
    adj[a].push_back(E.size());
    E.push_back({a, b, c});
    adj[b].push_back(E.size());
    E.push_back({b, a, 0});   // arista inversa, empieza en 0
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cin >> n >> m;
    adj.assign(n + 1, {});
    for (int i = 0; i < m; i++) {
        int a, b;
        ll c;
        cin >> a >> b >> c;
        agregar(a, b, c);
    }

    ll flujo = 0;
    while (true) {
        // BFS para hallar un camino con capacidad residual > 0
        vector<int> por(n + 1, -1);              // arista por la que llegamos a cada nodo
        queue<int> q;
        q.push(1);
        while (!q.empty() && por[n] == -1) {
            int u = q.front();
            q.pop();
            for (int id : adj[u]) {
                int v = E[id].b;
                if (E[id].cap > 0 && v != 1 && por[v] == -1) {
                    por[v] = id;
                    q.push(v);
                }
            }
        }
        if (por[n] == -1) break;                 // no hay más caminos

        ll empuje = LLONG_MAX;                   // la mínima capacidad del camino
        for (int v = n; v != 1; v = E[por[v]].a) empuje = min(empuje, E[por[v]].cap);
        for (int v = n; v != 1; v = E[por[v]].a) {
            E[por[v]].cap -= empuje;
            E[por[v] ^ 1].cap += empuje;         // la inversa gana lo que la directa pierde
        }
        flujo += empuje;
    }
    cout << flujo << "\n";
    return 0;
}
```

Con `4 5` y las aristas `1 2 3`, `2 4 2`, `1 3 4`, `3 4 5`, `4 1 3` imprime `6` (2 por el camino de arriba y 4 por el de abajo). Complejidad: $O(n \cdot m^2)$.

## Ejemplo resuelto 2: emparejamiento bipartito

**Problema.** Hay $n$ chicos y $m$ chicas, y $k$ pares "el chico $a$ y la chica $b$ se pueden emparejar". Halle el máximo número de parejas.

**Idea (camino de aumento).** Para cada chico intentamos emparejarlo con una chica libre. Si la chica que le gusta ya está con otro chico, intentamos **reubicar a ese otro** con otra chica, de forma recursiva.

```cpp
#include <bits/stdc++.h>
using namespace std;

int n, m, k;
vector<vector<int>> g;       // g[chico] = chicas con las que puede emparejarse
vector<int> pareja;          // pareja[chica] = chico con el que está, o 0
vector<bool> visto;

bool intentar(int chico) {
    for (int chica : g[chico]) {
        if (visto[chica]) continue;
        visto[chica] = true;
        if (pareja[chica] == 0 || intentar(pareja[chica])) {
            pareja[chica] = chico;
            return true;
        }
    }
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cin >> n >> m >> k;
    g.assign(n + 1, {});
    for (int i = 0; i < k; i++) {
        int a, b;
        cin >> a >> b;
        g[a].push_back(b);
    }

    pareja.assign(m + 1, 0);
    int total = 0;
    for (int chico = 1; chico <= n; chico++) {
        visto.assign(m + 1, false);
        if (intentar(chico)) total++;
    }
    cout << total << "\n";
    return 0;
}
```

Con `3 2 4` y los pares `1 1`, `1 2`, `2 1`, `3 1` imprime `2`: solo hay dos chicas, así que no puede haber más. Complejidad: $O(n \cdot k)$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Armchairs](https://codeforces.com/problemset/problem/1525/D) | Codeforces 1525D | 1800 | DP, flujos, emparejamientos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Firefly's Queries](https://codeforces.com/problemset/problem/2009/F) | Codeforces 2009F | 1700 | máscaras de bits, estructuras de datos, flujos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Problem about GCD](https://codeforces.com/problemset/problem/2043/D) | Codeforces 2043D | 1800 | fuerza bruta, flujos, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Download Speed](https://cses.fi/problemset/task/1694) | CSES | n/d | es el primer ejemplo. |
| <input type="checkbox" disabled> | Medio | [School Dance](https://cses.fi/problemset/task/1696) | CSES | n/d | es el segundo ejemplo (e imprimir las parejas). |
| <input type="checkbox" disabled> | Medio | [Ciel and Duel](https://codeforces.com/problemset/problem/321/B) | Codeforces 321B | 1900 | DP, flujos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Police Chase](https://cses.fi/problemset/task/1695) | CSES | n/d | el corte mínimo; las aristas que quedan saturadas tras el flujo máximo. |
| <input type="checkbox" disabled> | Difícil | [Distinct Routes](https://cses.fi/problemset/task/1711) | CSES | n/d | caminos que no comparten aristas (flujo con capacidad 1). |
| <input type="checkbox" disabled> | Difícil | [Binary Tree on Plane](https://codeforces.com/problemset/problem/277/E) | Codeforces 277E | 2400 | flujos, árboles |
| <input type="checkbox" disabled> | Muy difícil | [Politics](https://codeforces.com/problemset/problem/1061/E) | Codeforces 1061E | 2600 | flujos, grafos |
| <input type="checkbox" disabled> | Muy difícil | [Strange Set](https://codeforces.com/problemset/problem/1473/F) | Codeforces 1473F | 2700 | flujos, matemática |
| <input type="checkbox" disabled> | Muy difícil | [Buying Sets](https://codeforces.com/problemset/problem/103/E) | Codeforces 103E | 2900 | flujos, emparejamientos |

## Errores comunes

- Olvidar la **arista inversa** (sin ella no podemos "arrepentirnos" y el flujo sale menor).
- No actualizar la inversa al empujar flujo: `cap` directa baja y la inversa **sube**.
- Usar `int` para las capacidades cuando pueden pasar de $2 \times 10^9$.
- Usar Ford-Fulkerson con DFS y capacidades enormes: puede tardar mucho. Edmonds-Karp (BFS) es más seguro.
- En el emparejamiento, olvidar reiniciar `visto` para cada chico.
