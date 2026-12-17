---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "AL3a"
---

# Caminos mínimos: Dijkstra

!!! abstract "En una frase"
    Con Dijkstra encontramos la distancia más corta desde un nodo a todos los demás cuando las aristas tienen pesos no negativos.

## Qué cubre

- Por qué BFS no basta con pesos.
- El algoritmo de Dijkstra con `priority_queue`.
- Reconstruir el camino.

## Intuición

BFS cuenta aristas, no pesos, así que no nos sirve cuando cada arista cuesta distinto. Dijkstra, en cambio, siempre procesa el nodo **todavía no cerrado con menor distancia conocida**; como los pesos no son negativos, esa distancia ya no puede mejorar y queda definitiva.

## Concepto

1. `dist[origen] = 0`, el resto es "infinito".
2. Sacamos de la cola de prioridad el nodo $u$ con menor distancia.
3. Si esa distancia es mayor a la guardada, es una entrada vieja, así que la ignoramos.
4. Para cada arista `u → v` de peso $w$, si `dist[u] + w < dist[v]`, actualizamos y metemos $v$ en la cola.

Complejidad: $O((n + m) \log n)$.

!!! warning "Pesos negativos"
    Dijkstra **no** funciona con aristas negativas. Para eso existen Bellman-Ford y otras variantes que veremos más adelante.

## Ejemplo resuelto

**Problema.** Hay $n$ ciudades y $m$ vuelos dirigidos con costo. Calcule el costo mínimo de ir de la ciudad 1 a cada ciudad.

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, ll>>> g(n + 1);
    for (int i = 0; i < m; i++) {
        int a, b;
        ll w;
        cin >> a >> b >> w;
        g[a].push_back({b, w});
    }

    const ll INF = LLONG_MAX / 4;
    vector<ll> dist(n + 1, INF);
    priority_queue<pair<ll, int>, vector<pair<ll, int>>, greater<>> pq;
    dist[1] = 0;
    pq.push({0, 1});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;        // entrada vieja
        for (auto [v, w] : g[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    for (int i = 1; i <= n; i++) cout << dist[i] << " ";
    cout << "\n";
    return 0;
}
```

Para reconstruir el camino, guardamos `padre[v] = u` cada vez que mejoramos `dist[v]`, y retrocedemos desde el destino.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Shortest path of the king](https://codeforces.com/problemset/problem/3/A) | Codeforces 3A | 1000 | voraz, caminos mínimos |
| <input type="checkbox" disabled> | Fácil | [Product Queries](https://codeforces.com/problemset/problem/2193/E) | Codeforces 2193E | 1300 | DP, matemática, teoría de números, caminos mínimos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Rook, Bishop and King](https://codeforces.com/problemset/problem/370/A) | Codeforces 370A | 1100 | grafos, matemática, caminos mínimos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Shortest Routes I](https://cses.fi/problemset/task/1671) | CSES | n/d | es exactamente el ejemplo. |
| <input type="checkbox" disabled> | Medio | [Flight Discount](https://cses.fi/problemset/task/1195) | CSES | n/d | Dijkstra con un estado extra (si ya usaste el descuento). |
| <input type="checkbox" disabled> | Medio | [The Two Routes](https://codeforces.com/problemset/problem/601/A) | Codeforces 601A | 1600 | grafos, caminos mínimos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Investigation](https://cses.fi/problemset/task/1202) | CSES | n/d | además de la distancia mínima, cuenta caminos y mide extremos. |
| <input type="checkbox" disabled> | Difícil | [Dijkstra?](https://codeforces.com/problemset/problem/20/C) | Codeforces 20C | 1900 | grafos, caminos mínimos |
| <input type="checkbox" disabled> | Difícil | [Jzzhu and Cities](https://codeforces.com/problemset/problem/449/B) | Codeforces 449B | 2000 | grafos, voraz, caminos mínimos |
| <input type="checkbox" disabled> | Muy difícil | [Complete The Graph](https://codeforces.com/problemset/problem/715/B) | Codeforces 715B | 2300 | búsqueda binaria, constructivo, grafos, caminos mínimos |
| <input type="checkbox" disabled> | Muy difícil | [Minimum Path](https://codeforces.com/problemset/problem/1473/E) | Codeforces 1473E | 2400 | grafos, caminos mínimos |
| <input type="checkbox" disabled> | Muy difícil | [Legacy](https://codeforces.com/problemset/problem/786/B) | Codeforces 786B | 2300 | estructuras de datos, grafos, caminos mínimos |

## Errores comunes

- Usar `int` en las distancias: los costos acumulados pueden pasar de $2 \times 10^9$, así que ten cuidado con el overflow.
- Usar `INT_MAX` como infinito y desbordar al sumar. Mejor usemos `LLONG_MAX / 4`.
- No descartar las entradas viejas de la cola: el algoritmo sigue correcto pero se vuelve lento.
- Olvidar que el grafo es **dirigido** y añadir la arista de vuelta.
