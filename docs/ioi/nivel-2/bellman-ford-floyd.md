---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "AL3a"
---

# Caminos mínimos: Bellman-Ford y Floyd-Warshall

!!! abstract "En una frase"
    Veremos dos algoritmos de caminos mínimos que hacen lo que [Dijkstra](dijkstra.md) no puede: aceptar aristas con peso **negativo** (Bellman-Ford) y calcular la distancia entre **todos los pares** de nodos (Floyd-Warshall).

## Qué cubre

- Bellman-Ford: caminos mínimos con pesos negativos y detección de ciclos negativos.
- Floyd-Warshall: distancias entre todos los pares.
- Cuál elegir según el problema.

## Intuición

[Dijkstra](dijkstra.md) fija un nodo y no se vuelve a equivocar con él, porque asume que sumar una arista nunca acorta un camino. Pero con pesos negativos eso es falso, así que tenemos que ser más cuidadosos.

## Concepto

| Algoritmo | Qué resuelve | Costo |
|---|---|---|
| Dijkstra | Un origen, pesos $\ge 0$ | $O((n + m) \log n)$ |
| **Bellman-Ford** | Un origen, pesos de cualquier signo; detecta ciclos negativos | $O(n \cdot m)$ |
| **Floyd-Warshall** | **Todos** los pares, pesos de cualquier signo | $O(n^3)$ |

**Bellman-Ford.** Relajamos todas las aristas $n - 1$ veces: `si dist[u] + w < dist[v], entonces dist[v] = dist[u] + w`. Un camino mínimo sin ciclos tiene a lo sumo $n - 1$ aristas, así que $n - 1$ rondas bastan. Si en la ronda número $n$ **todavía** mejora algo, tenemos un **ciclo negativo** (uno cuya suma es negativa, que podemos recorrer una y otra vez bajando el costo).

**Floyd-Warshall.** Con `d[i][j]` = distancia de $i$ a $j$, para cada nodo intermedio $k$ probamos si pasar por $k$ mejora: `d[i][j] = min(d[i][j], d[i][k] + d[k][j])`. **El bucle de $k$ debe ser el más externo.**

## Ejemplo resuelto 1: todos los pares (Floyd-Warshall)

**Problema.** Hay $n$ ciudades y $m$ caminos de doble sentido con costo. Responda $q$ consultas "¿cuál es el costo mínimo de $a$ a $b$?" (o `-1` si no hay camino). ($n \le 500$)

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    const ll INF = LLONG_MAX / 4;
    int n, m, q;
    cin >> n >> m >> q;
    vector<vector<ll>> d(n + 1, vector<ll>(n + 1, INF));
    for (int i = 1; i <= n; i++) d[i][i] = 0;
    for (int i = 0; i < m; i++) {
        int a, b;
        ll c;
        cin >> a >> b >> c;
        d[a][b] = min(d[a][b], c);
        d[b][a] = min(d[b][a], c);
    }

    for (int k = 1; k <= n; k++)
        for (int i = 1; i <= n; i++)
            for (int j = 1; j <= n; j++)
                if (d[i][k] < INF && d[k][j] < INF)
                    d[i][j] = min(d[i][j], d[i][k] + d[k][j]);

    while (q--) {
        int a, b;
        cin >> a >> b;
        cout << (d[a][b] >= INF ? -1 : d[a][b]) << "\n";
    }
    return 0;
}
```

Para `4 3 5`, con los caminos `1 2 5`, `1 3 9`, `2 3 3` y las consultas `1 2`, `2 1`, `1 3`, `1 4`, `3 2`, el programa imprime `5 5 8 -1 3` (uno por línea). Complejidad: $O(n^3)$.

## Ejemplo resuelto 2: ciclo negativo (Bellman-Ford)

**Problema.** Hay $n$ nodos y $m$ aristas **dirigidas** con costo (pueden ser negativos). ¿Existe algún ciclo cuya suma de costos sea negativa? Imprima `SI` o `NO`.

**Idea.** Empezamos con `dist[v] = 0` para **todos** los nodos (como si hubiera un origen invisible conectado a todos con costo 0), y relajamos $n$ rondas. Si en la ronda $n$ mejora algo, hay un ciclo negativo.

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<array<ll, 3>> aristas(m);
    for (auto &e : aristas) cin >> e[0] >> e[1] >> e[2];

    vector<ll> dist(n + 1, 0);
    bool ciclo = false;
    for (int ronda = 1; ronda <= n; ronda++) {
        bool mejoro = false;
        for (auto &[u, v, w] : aristas) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                mejoro = true;
            }
        }
        if (!mejoro) break;
        if (ronda == n) ciclo = true;
    }
    cout << (ciclo ? "SI" : "NO") << "\n";
    return 0;
}
```

Con `4 5` y las aristas `1 2 1`, `2 4 1`, `3 1 1`, `4 1 -3`, `4 3 -1`, imprime `SI` (el ciclo $1 \to 2 \to 4 \to 1$ suma $-1$). Con `3 3` y `1 2 1`, `2 3 1`, `1 3 5`, imprime `NO`. Complejidad: $O(n \cdot m)$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Shortest path of the king](https://codeforces.com/problemset/problem/3/A) | Codeforces 3A | 1000 | voraz, caminos mínimos |
| <input type="checkbox" disabled> | Fácil | [Rook, Bishop and King](https://codeforces.com/problemset/problem/370/A) | Codeforces 370A | 1100 | grafos, matemática, caminos mínimos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Polygon](https://codeforces.com/problemset/problem/1360/E) | Codeforces 1360E | 1300 | DP, grafos, implementación, caminos mínimos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Shortest Routes II](https://cses.fi/problemset/task/1672) | CSES | n/d | es el primer ejemplo. |
| <input type="checkbox" disabled> | Medio | [Cycle Finding](https://cses.fi/problemset/task/1197) | CSES | n/d | detectar un ciclo negativo (y reconstruirlo). |
| <input type="checkbox" disabled> | Medio | [Greg and Graph](https://codeforces.com/problemset/problem/295/B) | Codeforces 295B | 1700 | DP, grafos, caminos mínimos |
| <input type="checkbox" disabled> | Difícil | [High Score](https://cses.fi/problemset/task/1673) | CSES | n/d | el camino **más largo** con ciclos positivos que se pueden alcanzar desde el inicio y llegar al final. |
| <input type="checkbox" disabled> | Difícil | [Dijkstra?](https://codeforces.com/problemset/problem/20/C) | Codeforces 20C | 1900 | grafos, caminos mínimos |
| <input type="checkbox" disabled> | Difícil | [Roads in Berland](https://codeforces.com/problemset/problem/25/C) | Codeforces 25C | 1900 | grafos, caminos mínimos |
| <input type="checkbox" disabled> | Muy difícil | [Minimum Path](https://codeforces.com/problemset/problem/1473/E) | Codeforces 1473E | 2400 | grafos, caminos mínimos |
| <input type="checkbox" disabled> | Muy difícil | [Legacy](https://codeforces.com/problemset/problem/786/B) | Codeforces 786B | 2300 | estructuras de datos, grafos, caminos mínimos |
| <input type="checkbox" disabled> | Muy difícil | [Complete The Graph](https://codeforces.com/problemset/problem/715/B) | Codeforces 715B | 2300 | búsqueda binaria, constructivo, grafos, caminos mínimos |

## Errores comunes

- Poner el bucle de $k$ **dentro** de los de $i$ y $j$ en Floyd-Warshall: da respuestas incorrectas, y sin avisar.
- Usar `INF` demasiado grande y desbordar al sumar `INF + INF`: por eso comprobamos `< INF` antes de sumar.
- Usar Bellman-Ford con $n \cdot m$ grande (por ejemplo, $2 \times 10^5 \cdot 2 \times 10^5$): es demasiado lento. Con pesos no negativos, mejor usemos [Dijkstra](dijkstra.md).
- Asumir que un ciclo negativo **cualquiera** afecta a la respuesta: solo importa si podemos **alcanzarlo** desde el origen y desde él podemos llegar al destino.
