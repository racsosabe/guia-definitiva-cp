---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "AL3a"
---

# Cuadrículas como grafos

!!! abstract "En una frase"
    Una cuadrícula con paredes es un grafo en el que cada casilla se conecta con sus vecinas, así que BFS y DFS funcionan igual.

## Qué cubre

- Recorrer 4 (o 8) direcciones con un arreglo de desplazamientos.
- BFS para el camino más corto en una cuadrícula.
- Reconstruir el camino.

## Intuición

Notemos que no hace falta construir una lista de adyacencia: los vecinos de la casilla `(r, c)` son `(r±1, c)` y `(r, c±1)`, siempre que estén dentro de la cuadrícula y no sean pared.

## Concepto

Plantilla de direcciones y de validación:

```cpp
const int dr[4] = {1, -1, 0, 0};
const int dc[4] = {0, 0, 1, -1};
// ...
for (int k = 0; k < 4; k++) {
    int nr = r + dr[k], nc = c + dc[k];
    if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;  // fuera
    if (g[nr][nc] == '#') continue;                        // pared
    // casilla válida
}
```

Para **reconstruir el camino**, guardamos en cada casilla desde qué dirección llegamos y, al final, retrocedemos desde la meta hasta el inicio.

## Ejemplo resuelto

**Problema.** Un laberinto de $n \times m$ tiene casillas libres `.`, paredes `#`, el inicio `A` y la meta `B`. Imprima la menor cantidad de pasos de `A` a `B`, o `-1` si no se puede.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<string> g(n);
    for (auto &s : g) cin >> s;

    int sr = 0, sc = 0, er = 0, ec = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            if (g[i][j] == 'A') { sr = i; sc = j; }
            if (g[i][j] == 'B') { er = i; ec = j; }
        }

    const int dr[4] = {1, -1, 0, 0};
    const int dc[4] = {0, 0, 1, -1};
    vector<vector<int>> dist(n, vector<int>(m, -1));
    queue<pair<int, int>> q;
    dist[sr][sc] = 0;
    q.push({sr, sc});
    while (!q.empty()) {
        auto [r, c] = q.front(); q.pop();
        for (int k = 0; k < 4; k++) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
            if (g[nr][nc] == '#' || dist[nr][nc] != -1) continue;
            dist[nr][nc] = dist[r][c] + 1;
            q.push({nr, nc});
        }
    }
    cout << dist[er][ec] << "\n";
    return 0;
}
```

Si `B` no es alcanzable, `dist[er][ec]` se queda en `-1`. Complejidad: $O(n \cdot m)$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Counting Rooms](https://cses.fi/problemset/task/1192) | CSES | n/d | cuenta las regiones conexas de casillas libres. |
| <input type="checkbox" disabled> | Fácil | [DZY Loves Chessboard](https://codeforces.com/problemset/problem/445/A) | Codeforces 445A | 1200 | DFS, implementación |
| <input type="checkbox" disabled> | Fácil | [Districts Connection](https://codeforces.com/problemset/problem/1433/D) | Codeforces 1433D | 1200 | constructivo, DFS <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Labyrinth](https://cses.fi/problemset/task/1193) | CSES | n/d | el ejemplo de arriba, pero imprimiendo también el camino (`UDLR`). |
| <input type="checkbox" disabled> | Medio | [The Labyrinth](https://codeforces.com/problemset/problem/616/C) | Codeforces 616C | 1600 | DFS |
| <input type="checkbox" disabled> | Medio | [Maze](https://codeforces.com/problemset/problem/377/A) | Codeforces 377A | 1600 | DFS |
| <input type="checkbox" disabled> | Difícil | [Monsters](https://cses.fi/problemset/task/1194) | CSES | n/d | BFS desde varios orígenes a la vez (los monstruos) y otro BFS para el jugador. |
| <input type="checkbox" disabled> | Difícil | [Ice Cave](https://codeforces.com/problemset/problem/540/C) | Codeforces 540C | 2000 | DFS |
| <input type="checkbox" disabled> | Difícil | [Labyrinth](https://codeforces.com/problemset/problem/1666/L) | Codeforces 1666L | 1800 | DFS, grafos |
| <input type="checkbox" disabled> | Muy difícil | [Knight's Tour](https://cses.fi/problemset/task/1689) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Bear and Square Grid](https://codeforces.com/problemset/problem/679/C) | Codeforces 679C | 2400 | DFS, DSU, implementación |
| <input type="checkbox" disabled> | Muy difícil | [Board Game](https://codeforces.com/problemset/problem/605/D) | Codeforces 605D | 2500 | estructuras de datos, DFS |

## Errores comunes

- Confundir filas con columnas ($n$ filas, $m$ columnas).
- No comprobar los límites **antes** de leer `g[nr][nc]`.
- Olvidar marcar la casilla inicial como visitada.
- Usar DFS recursivo en una cuadrícula de $10^6$ casillas: desborda la pila. Mejor usemos BFS.
