---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "AL2"
---

# DP clásica: mochila y subsecuencias

!!! abstract "En una frase"
    Veremos los tres problemas de DP que aparecen una y otra vez, y que nos sirven de molde para muchos otros: la mochila, la subsecuencia común más larga y la distancia de edición.

## Qué cubre

- Mochila 0/1 (*knapsack*).
- Subsecuencia común más larga (LCS).
- Distancia de edición.

Antes de empezar, repasemos [Introducción a DP](dp-intro.md): estado, transición y caso base.

## Mochila 0/1

**Problema.** Hay $n$ libros con precio `h[i]` y páginas `s[i]`. Tenemos $x$ de presupuesto. ¿Cuál es el máximo de páginas que podemos comprar, con cada libro a lo sumo una vez?

- **Estado:** `dp[j]` = máximo de páginas con presupuesto $j$.
- **Transición:** para cada libro, `dp[j] = max(dp[j], dp[j - h[i]] + s[i])`.
- **Importante:** recorremos $j$ **de mayor a menor**, para no usar el mismo libro dos veces.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, x;
    cin >> n >> x;
    vector<int> h(n), s(n);
    for (auto &v : h) cin >> v;
    for (auto &v : s) cin >> v;

    vector<int> dp(x + 1, 0);
    for (int i = 0; i < n; i++)
        for (int j = x; j >= h[i]; j--)
            dp[j] = max(dp[j], dp[j - h[i]] + s[i]);
    cout << dp[x] << "\n";
    return 0;
}
```

Complejidad: $O(n \cdot x)$.

## Subsecuencia común más larga (LCS)

**Problema.** Dadas dos cadenas $a$ y $b$, halle la longitud de la subsecuencia más larga que aparece en ambas (en el mismo orden, no necesariamente seguidas).

- **Estado:** `dp[i][j]` = LCS de los primeros $i$ caracteres de $a$ y los primeros $j$ de $b$.
- **Transición:** si `a[i-1] == b[j-1]`, `dp[i][j] = dp[i-1][j-1] + 1`; si no, `max(dp[i-1][j], dp[i][j-1])`.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    int n = a.size(), m = b.size();
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++) {
            if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
            else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
        }
    cout << dp[n][m] << "\n";
    return 0;
}
```

## Distancia de edición

Es casi igual a LCS, pero ahora `dp[i][j]` guarda el **mínimo de operaciones** (insertar, borrar o cambiar un carácter) para convertir los primeros $i$ caracteres de $a$ en los primeros $j$ de $b$. Casos base: `dp[i][0] = i` y `dp[0][j] = j`. Transición:

```text
si a[i-1] == b[j-1]:  dp[i][j] = dp[i-1][j-1]
si no:                dp[i][j] = 1 + min(dp[i-1][j],     // borrar
                                         dp[i][j-1],     // insertar
                                         dp[i-1][j-1])   // cambiar
```

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Cut Ribbon](https://codeforces.com/problemset/problem/189/A) | Codeforces 189A | 1300 | fuerza bruta, DP |
| <input type="checkbox" disabled> | Fácil | [Alternating Subsequence](https://codeforces.com/problemset/problem/1343/C) | Codeforces 1343C | 1200 | DP, voraz, dos punteros |
| <input type="checkbox" disabled> | Fácil | [Sereja and Suffixes](https://codeforces.com/problemset/problem/368/B) | Codeforces 368B | 1100 | estructuras de datos, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Book Shop](https://cses.fi/problemset/task/1158) | CSES | n/d | mochila 0/1. |
| <input type="checkbox" disabled> | Medio | [Money Sums](https://cses.fi/problemset/task/1745) | CSES | n/d | mochila donde el estado es "¿se puede formar la suma `j`?". |
| <input type="checkbox" disabled> | Medio | [Longest Common Subsequence](https://cses.fi/problemset/task/3403) | CSES | n/d | LCS (aquí además hay que reconstruir la subsecuencia). |
| <input type="checkbox" disabled> | Difícil | [Yet Another Problem On a Subsequence](https://codeforces.com/problemset/problem/1000/D) | Codeforces 1000D | 1900 | combinatoria, DP |
| <input type="checkbox" disabled> | Difícil | [Round Subset](https://codeforces.com/problemset/problem/837/D) | Codeforces 837D | 2100 | DP, matemática |
| <input type="checkbox" disabled> | Difícil | [Writing Code](https://codeforces.com/problemset/problem/543/A) | Codeforces 543A | 1800 | DP |
| <input type="checkbox" disabled> | Muy difícil | [Vasya and Binary String](https://codeforces.com/problemset/problem/1107/E) | Codeforces 1107E | 2400 | DP |
| <input type="checkbox" disabled> | Muy difícil | [Beautiful numbers](https://codeforces.com/problemset/problem/55/D) | Codeforces 55D | 2500 | DP, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Anthem of Berland](https://codeforces.com/problemset/problem/808/G) | Codeforces 808G | 2300 | DP, strings <!-- sugerido por etiquetas: revisar --> |

## Errores comunes

- Recorrer $j$ de menor a mayor en la mochila 0/1: cada objeto se usaría varias veces (eso sería la mochila con repeticiones).
- Mezclar índices de cadenas (empiezan en 0) con los de la tabla `dp` (empiezan en 1).
- No inicializar la primera fila y columna de la tabla en la distancia de edición.
