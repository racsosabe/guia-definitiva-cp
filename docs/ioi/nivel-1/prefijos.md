---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 1 · Temas básicos"
silabo: "AL3a"
---

# Sumas de prefijos

!!! abstract "En una frase"
    Precalculamos las sumas acumuladas una vez para responder cualquier suma de un tramo en $O(1)$.

## Qué cubre

- Suma de prefijos en una dimensión.
- Suma de prefijos en una cuadrícula (2D).
- Arreglo de diferencias para sumar en un rango.

## Intuición

La suma de los elementos de $l$ a $r$ es "todo hasta $r$" menos "todo hasta $l - 1$". Entonces, si ya tenemos guardado "todo hasta $i$" para cada $i$, la respuesta sale con una sola resta.

## Concepto

Definimos `pre[0] = 0` y `pre[i] = a[1] + … + a[i]` (índices desde 1). Entonces:

```text
suma(l, r) = pre[r] - pre[l - 1]
```

Construir `pre` cuesta $O(n)$ y cada consulta $O(1)$. Sin esta técnica, $q$ consultas con $n$ elementos costarían $O(nq)$.

**En 2D**, con `pre[i][j]` la suma del rectángulo desde `(1,1)` hasta `(i,j)`:

```cpp
pre[i][j] = a[i][j] + pre[i-1][j] + pre[i][j-1] - pre[i-1][j-1];
// suma del rectángulo (x1,y1)-(x2,y2):
pre[x2][y2] - pre[x1-1][y2] - pre[x2][y1-1] + pre[x1-1][y1-1];
```

**Arreglo de diferencias** (el "inverso"): para sumar $v$ a todo el rango `[l, r]` en $O(1)$, hacemos `d[l] += v; d[r + 1] -= v`. Al final, la suma acumulada de $d$ nos da el arreglo resultante.

## Ejemplo resuelto

**Problema.** Dado un arreglo de $n$ enteros y $q$ consultas `(l, r)`, responda la suma de cada tramo. ($n, q \le 2 \times 10^5$)

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    vector<long long> pre(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        pre[i] = pre[i - 1] + x;
    }
    while (q--) {
        int l, r;
        cin >> l >> r;
        cout << pre[r] - pre[l - 1] << "\n";
    }
    return 0;
}
```

Con $n = 5$, `a = 3 2 4 5 1` y la consulta `2 4`, la respuesta es `2 + 4 + 5 = 11`.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Static Range Sum Queries](https://cses.fi/problemset/task/1646) | CSES | n/d | el ejemplo de arriba. |
| <input type="checkbox" disabled> | Fácil | [Ilya and Queries](https://codeforces.com/problemset/problem/313/B) | Codeforces 313B | 1100 | DP, implementación |
| <input type="checkbox" disabled> | Fácil | [Fence](https://codeforces.com/problemset/problem/363/B) | Codeforces 363B | 1100 | fuerza bruta, DP |
| <input type="checkbox" disabled> | Medio | [Forest Queries](https://cses.fi/problemset/task/1652) | CSES | n/d | prefijos en 2D. |
| <input type="checkbox" disabled> | Medio | [Subarray Sums II](https://cses.fi/problemset/task/1661) | CSES | n/d | cuenta tramos con suma `x` usando prefijos y un `map` (sirve con negativos). |
| <input type="checkbox" disabled> | Medio | [Little Girl and Maximum Sum](https://codeforces.com/problemset/problem/276/C) | Codeforces 276C | 1500 | estructuras de datos, voraz, implementación, ordenamiento |
| <input type="checkbox" disabled> | Difícil | [Subarray Divisibility](https://cses.fi/problemset/task/1662) | CSES | n/d | prefijos y restos módulo `n`. |
| <input type="checkbox" disabled> | Difícil | [XOR on Segment](https://codeforces.com/problemset/problem/242/E) | Codeforces 242E | 2000 | máscaras de bits, estructuras de datos |
| <input type="checkbox" disabled> | Difícil | [Number of Ways](https://codeforces.com/problemset/problem/466/C) | Codeforces 466C | 1700 | búsqueda binaria, fuerza bruta, estructuras de datos, DP, dos punteros |
| <input type="checkbox" disabled> | Muy difícil | [Array and Segments (Hard version)](https://codeforces.com/problemset/problem/1108/E2) | Codeforces 1108E2 | 2100 | estructuras de datos, implementación |
| <input type="checkbox" disabled> | Muy difícil | [Subarray Sorting](https://codeforces.com/problemset/problem/1187/D) | Codeforces 1187D | 2400 | estructuras de datos, ordenamiento |
| <input type="checkbox" disabled> | Muy difícil | [Sum Over Zero](https://codeforces.com/problemset/problem/1788/E) | Codeforces 1788E | 2200 | estructuras de datos, DFS, DP |

## Errores comunes

- Indexar desde 0 y desde 1 a la vez: usemos `pre[0] = 0` y trabajemos desde 1.
- Usar `int` en `pre`: las sumas acumuladas crecen rápido, así que usemos `long long`.
- En 2D, olvidar sumar o restar uno de los cuatro términos del rectángulo.
- Si hay **actualizaciones** entre consultas, los prefijos no bastan: necesitamos un [Fenwick tree](../nivel-3/fenwick.md).
