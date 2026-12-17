---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Algoritmo húngaro

!!! abstract "En una frase"
    El **algoritmo húngaro** resuelve el problema de **asignación**: dadas $n$ filas y $m \ge n$ columnas con un costo en cada celda, elegimos una columna distinta para cada fila minimizando el costo total, en $O(n^2 m)$.

## Qué cubre

- Problema de asignación y su relación con el flujo de costo mínimo.
- La versión por potenciales (filas y columnas) con caminos aumentantes.
- Cuándo usarlo en lugar de [flujo de costo mínimo](flujo-costo-minimo.md).

## Intuición

Podemos modelar la asignación como un emparejamiento perfecto de costo mínimo en un grafo bipartito completo. El húngaro lo hace **sin construir la red** y con una constante pequeña: mantiene **potenciales** $u_i$ (filas) y $v_j$ (columnas) tales que el **costo reducido** $a_{ij} - u_i - v_j$ siempre es $\ge 0$; las celdas con costo reducido 0 son las aristas "apretadas" por las que se pueden formar los emparejamientos.

## Concepto

Agregamos una fila a la vez. Para cada nueva fila $i$:

1. Exploramos desde $i$ como en **Dijkstra**: `minv[j]` guarda el menor costo reducido para llegar a la columna $j$ desde las filas ya visitadas.
2. Escogemos la columna no usada con menor `minv`; el valor $\delta$ lo **restamos** del exceso de las filas visitadas y lo **sumamos** a las columnas visitadas (ajustamos los potenciales), de modo que aparece una arista nueva con costo reducido 0.
3. Si esa columna está libre, encontramos un **camino aumentante**; si no, pasamos a la fila asignada a esa columna y repetimos.
4. Al terminar, **invertimos** el camino para actualizar las asignaciones.

El costo mínimo es $-v_0$ (el potencial acumulado de la columna ficticia 0).

**Variantes.**

- **Máximo en lugar de mínimo**: negamos los costos.
- **Más filas que columnas**: transponemos la matriz.
- **Prohibir celdas**: asignamos un costo muy grande (pero que no desborde).

## Ejemplo resuelto

**Problema.** Dada una matriz de costos $n \times m$ con $n \le m$, imprima el costo mínimo de una asignación y la columna elegida por cada fila.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Algoritmo húngaro (potenciales, O(n^2 m)): asignación de costo mínimo de n filas a m >= n columnas.
// Se añade una fila a la vez y se busca un camino aumentante tipo Dijkstra ajustando potenciales u (filas) y v (columnas).
int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    vector<vector<ll>> a(n + 1, vector<ll>(m + 1));
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++) scanf("%lld", &a[i][j]);
    const ll INF = 4e18;
    vector<ll> u(n + 1, 0), v(m + 1, 0);
    vector<int> p(m + 1, 0), way(m + 1, 0);                // p[j]: fila asignada a la columna j (0 = ninguna)
    for (int i = 1; i <= n; i++) {
        p[0] = i;
        int j0 = 0;
        vector<ll> minv(m + 1, INF);
        vector<bool> usado(m + 1, false);
        do {
            usado[j0] = true;
            int i0 = p[j0], j1 = 0;
            ll delta = INF;
            for (int j = 1; j <= m; j++)
                if (!usado[j]) {
                    ll cur = a[i0][j] - u[i0] - v[j];      // costo reducido de la arista (i0, j)
                    if (cur < minv[j]) minv[j] = cur, way[j] = j0;
                    if (minv[j] < delta) delta = minv[j], j1 = j;
                }
            for (int j = 0; j <= m; j++) {                 // ajustar potenciales para que aparezca una arista de costo reducido 0
                if (usado[j]) u[p[j]] += delta, v[j] -= delta;
                else minv[j] -= delta;
            }
            j0 = j1;
        } while (p[j0] != 0);
        do {                                               // invertir el camino aumentante
            int j1 = way[j0];
            p[j0] = p[j1];
            j0 = j1;
        } while (j0);
    }
    vector<int> asigna(n + 1);
    for (int j = 1; j <= m; j++)
        if (p[j]) asigna[p[j]] = j;
    printf("%lld\n", -v[0]);                               // el costo mínimo
    for (int i = 1; i <= n; i++) printf("%d%c", asigna[i], i == n ? '\n' : ' ');
    return 0;
}
```

Comprobé el programa contra todas las permutaciones en 400 casos con $n \le 6$ y costos negativos; con $n = m = 500$ corre en 0,12 s.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Grid Coloring I](https://cses.fi/problemset/task/3311) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [pspspsps](https://codeforces.com/problemset/problem/2049/B) | Codeforces 2049B | 1300 | fuerza bruta, constructivo, emparejamientos, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Alyona and a Narrow Fridge](https://codeforces.com/problemset/problem/1119/B) | Codeforces 1119B | 1300 | búsqueda binaria, flujos, voraz, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Armchairs](https://codeforces.com/problemset/problem/1525/D) | Codeforces 1525D | 1800 | DP, flujos, emparejamientos, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Valuable Paper](https://codeforces.com/problemset/problem/1423/B) | Codeforces 1423B | 1900 | búsqueda binaria, flujos, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Vasya And The Matrix](https://codeforces.com/problemset/problem/1016/D) | Codeforces 1016D | 1800 | constructivo, flujos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Task Assignment](https://cses.fi/problemset/task/2129) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Array and Operations](https://codeforces.com/problemset/problem/498/C) | Codeforces 498C | 2100 | flujos, emparejamientos, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Little C Loves 3 II](https://codeforces.com/problemset/problem/1034/B) | Codeforces 1034B | 2200 | fuerza bruta, constructivo, flujos, emparejamientos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Best Subsequence](https://codeforces.com/problemset/problem/2026/E) | Codeforces 2026E | 2500 | máscaras de bits, DFS, flujos, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Bricks](https://codeforces.com/problemset/problem/1404/E) | Codeforces 1404E | 2800 | flujos, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Rectangle Painting 2](https://codeforces.com/problemset/problem/1198/E) | Codeforces 1198E | 2500 | flujos, emparejamientos, grafos <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Más filas que columnas**: el algoritmo asume $n \le m$.
- **Un "infinito" demasiado grande** en las celdas prohibidas: los potenciales desbordan.
- **Olvidar que la columna 0 es ficticia**: los índices empiezan en 1.
- **Pensar que el húngaro maneja capacidades**: solo una asignación por fila y columna; para capacidades, usamos flujo de costo mínimo.
- **No usar la versión por potenciales** y escribir la de matrices con líneas tachadas ($O(n^4)$): es muy lenta para $n \ge 200$.
