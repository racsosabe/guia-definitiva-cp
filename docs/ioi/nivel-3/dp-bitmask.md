---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "AL2"
---

# DP con máscaras de bits (*bitmask*)

!!! abstract "En una frase"
    Cuando $n \le 20$, el estado de la DP puede ser "qué elementos ya usamos", guardado como un número cuyos bits son 0 o 1.

## Qué cubre

- Representar subconjuntos como máscaras.
- Estados `dp[mask]` y transiciones agregando un elemento.
- Complejidad $O(2^n \cdot n)$.

## Intuición

Si tenemos que decidir el orden en que se usan $n$ elementos y $n$ es chico, probar todos los órdenes ($n!$) es demasiado. Pero muchas veces **no importa el orden** en que usamos los elementos ya usados, solo **cuáles** usamos. Y hay $2^n$ subconjuntos, muchos menos que $n!$.

## Concepto

Una máscara `mask` es un entero; el bit $i$ en 1 significa que el elemento $i$ ya fue usado.

```cpp
mask & (1 << i)        // ¿está el elemento i?
mask | (1 << i)        // agregar el elemento i
mask ^ (1 << i)        // quitar (o alternar) el elemento i
```

Planteamiento general:

1. `dp[mask]` = el mejor resultado habiendo usado exactamente los elementos de `mask`.
2. Para cada `mask` y cada $i$ no usado, mejoramos `dp[mask | (1 << i)]`.
3. Recorremos las máscaras de menor a mayor: `mask | (1 << i)` siempre es mayor que `mask`.

## Ejemplo resuelto

**Problema.** Hay $n \le 20$ personas con pesos `w[i]` y un ascensor con capacidad $x$. ¿Cuál es el mínimo de viajes para subir a todos?

**Estado.** `dp[mask]` = el par `(viajes, peso del último viaje)` mínimo (en ese orden) para subir a las personas de `mask`. Al comparar pares, ya preferimos menos viajes y, a igual cantidad, menos peso en el último.

**Transición.** Al añadir a la persona $i$: si cabe en el último viaje, la sumamos a su peso; si no, empezamos un viaje nuevo con ella.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> w(n);
    for (auto &v : w) cin >> v;

    const pair<int, long long> INF = {INT_MAX, 0};
    vector<pair<int, long long>> dp(1 << n, INF);
    dp[0] = {1, 0};   // un viaje ya iniciado, vacío
    for (int mask = 0; mask < (1 << n); mask++) {
        if (dp[mask] == INF) continue;
        for (int i = 0; i < n; i++) {
            if (mask & (1 << i)) continue;
            auto [viajes, peso] = dp[mask];
            pair<int, long long> sig;
            if (peso + w[i] <= x) sig = {viajes, peso + w[i]};
            else sig = {viajes + 1, w[i]};
            dp[mask | (1 << i)] = min(dp[mask | (1 << i)], sig);
        }
    }
    cout << dp[(1 << n) - 1].first << "\n";
    return 0;
}
```

Complejidad: $O(2^n \cdot n)$, unos $2 \times 10^7$ pasos con $n = 20$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Apple Division](https://cses.fi/problemset/task/1623) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Projects](https://cses.fi/problemset/task/1140) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Preparing Olympiad](https://codeforces.com/problemset/problem/550/B) | Codeforces 550B | 1400 | máscaras de bits, fuerza bruta |
| <input type="checkbox" disabled> | Medio | [Elevator Rides](https://cses.fi/problemset/task/1653) | CSES | n/d | es el ejemplo. |
| <input type="checkbox" disabled> | Medio | [Counting Tilings](https://cses.fi/problemset/task/2181) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Kefa and Dishes](https://codeforces.com/problemset/problem/580/D) | Codeforces 580D | 1800 | máscaras de bits, DP |
| <input type="checkbox" disabled> | Difícil | [Hamiltonian Flights](https://cses.fi/problemset/task/1690) | CSES | n/d | contar caminos que pasan por todas las ciudades; el estado también guarda el último nodo. |
| <input type="checkbox" disabled> | Difícil | [Little Pony and Harmony Chest](https://codeforces.com/problemset/problem/453/B) | Codeforces 453B | 2000 | máscaras de bits, fuerza bruta, DP |
| <input type="checkbox" disabled> | Difícil | [Looking for Order](https://codeforces.com/problemset/problem/8/C) | Codeforces 8C | 2000 | máscaras de bits, DP |
| <input type="checkbox" disabled> | Muy difícil | [Task Assignment](https://cses.fi/problemset/task/2129) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Remembering Strings](https://codeforces.com/problemset/problem/543/C) | Codeforces 543C | 2500 | máscaras de bits, DP |
| <input type="checkbox" disabled> | Muy difícil | [Continuous City](https://codeforces.com/problemset/problem/1479/C) | Codeforces 1479C | 2500 | máscaras de bits, constructivo <!-- sugerido por etiquetas: revisar --> |

## Errores comunes

- Usar `1 << n` con $n \ge 31$: hay overflow.
- Declarar `dp` de tamaño $2^n$ con valores grandes: memoria. Con $n = 20$ y `long long` son 8 MB, y el doble si guardamos pares.
- No inicializar con "infinito" los estados no alcanzados.
- Recorrer las máscaras en un orden que usa estados aún no calculados.
