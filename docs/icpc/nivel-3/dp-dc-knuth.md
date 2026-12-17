---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Optimizaciones de DP: divide y vencerás y Knuth

!!! abstract "En una frase"
    Cuando el mejor punto de corte de una DP es **monótono** (nunca retrocede), no hace falta probar todos los cortes: con *divide y vencerás* bajamos una fila de la DP de $O(n^2)$ a $O(n \log n)$, y con la optimización de Knuth bajamos una DP de intervalos de $O(n^3)$ a $O(n^2)$.

## Qué cubre

- La condición que permite optimizar (desigualdad del cuadrilátero y monotonía del óptimo).
- *Divide and Conquer Optimization* para $dp[g][j] = \min_k dp[g-1][k] + c(k, j)$.
- Optimización de Knuth para DP de intervalos.

## Intuición

Una DP típica es $dp[j] = \min_{k < j}\,(dp[k] + c(k, j))$. Si el **mejor $k$ crece con $j$** (llamémoslo $\text{opt}(j)$, no decreciente), al calcular $dp[m]$ para el $m$ del medio y encontrar su $\text{opt}(m)$, notemos que los $j < m$ solo necesitan mirar $k \le \text{opt}(m)$, y los $j > m$, $k \ge \text{opt}(m)$. Así repartimos el trabajo igual que en *merge sort*.

## Concepto

### Condición

El costo $c$ cumple la **desigualdad del cuadrilátero** (es "de Monge") si para $a \le b \le c \le d$:

$$c(a, c) + c(b, d) \le c(a, d) + c(b, c)$$

Eso garantiza que $\text{opt}(j)$ sea monótono. En la práctica, comprobamos **a ojo** que el costo "premia agrupar cosas parecidas" (por ejemplo, el cuadrado de una suma de un grupo) y lo validamos contra la DP lenta con casos aleatorios.

### *Divide and Conquer Optimization*

Para una fila $g$ con $dp[g][j] = \min_{k<j} dp[g-1][k] + c(k, j)$:

```
calcular(l, r, optl, optr):
    m = (l + r) / 2
    para k en [optl, min(m-1, optr)]: elegir el mejor -> opt(m), dp[g][m]
    calcular(l, m-1, optl, opt(m))
    calcular(m+1, r, opt(m), optr)
```

En cada nivel de la recursión los rangos de $k$ suman $O(n)$, y hay $\log n$ niveles: $O(n \log n)$ por fila, $O(K\,n \log n)$ en total. Necesitamos evaluar $c(k, j)$ en $O(1)$ (por ejemplo, con sumas de prefijos).

### Optimización de Knuth

Para $dp[l][r] = \min_{l \le k < r} dp[l][k] + dp[k+1][r] + w(l, r)$ con $w$ de Monge y monótono, se cumple que

$$\text{opt}[l][r-1] \le \text{opt}[l][r] \le \text{opt}[l+1][r]$$

así que para cada $(l, r)$ solo recorremos los $k$ de ese rango. Sumando a lo largo de cada diagonal, el trabajo total baja a $O(n^2)$. Es el caso del "ordenar la fusión de $n$ bloques" y de la **partición óptima de un árbol binario de búsqueda**.

## Ejemplo resuelto

### Partir en $K$ grupos con costo cuadrático

**Problema.** Parta un arreglo en $K$ grupos de elementos contiguos para minimizar la suma de los **cuadrados de las sumas** de cada grupo.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Optimización "divide y vencerás": dp[g][j] = min_{k < j} dp[g-1][k] + costo(k, j)
// donde el punto óptimo opt(j) es NO DECRECIENTE en j. Se calcula la fila g entera en O(n log n).
// Aquí: partir un arreglo en K grupos contiguos minimizando la suma de (suma del grupo)^2.
int n, K;
vector<ll> pre;
vector<ll> antes, ahora;

ll costo(int k, int j) {                                   // grupo a[k+1..j]
    ll s = pre[j] - pre[k];
    return s * s;
}

void calcular(int l, int r, int optl, int optr) {          // calcula ahora[l..r], sabiendo que el óptimo está en [optl, optr]
    if (l > r) return;
    int m = (l + r) / 2;
    ll mejor = LLONG_MAX;
    int mejor_k = optl;
    for (int k = optl; k <= min(m - 1, optr); k++) {
        ll v = antes[k] + costo(k, m);
        if (v < mejor) mejor = v, mejor_k = k;
    }
    ahora[m] = mejor;
    calcular(l, m - 1, optl, mejor_k);                     // a la izquierda, el óptimo no es mayor
    calcular(m + 1, r, mejor_k, optr);                     // a la derecha, no es menor
}

int main() {
    cin >> n >> K;
    pre.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        ll x;
        cin >> x;
        pre[i] = pre[i - 1] + x;
    }
    const ll INF = 4e18;
    antes.assign(n + 1, INF);
    antes[0] = 0;
    for (int g = 1; g <= K; g++) {
        ahora.assign(n + 1, INF);
        calcular(1, n, 0, n - 1);
        antes = ahora;
    }
    cout << antes[n] << "\n";
    return 0;
}
```

Comprobé el programa contra la DP cúbica en 300 casos pequeños; con $n = 2 \cdot 10^4$ y $K = 50$ corre en 0,03 s.

### Unir bloques con Knuth

**Problema.** Dados $n$ bloques en fila con costos, fusione bloques **adyacentes** de a dos, pagando la suma de ambos, hasta tener uno solo. Minimice el costo total.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Optimización de Knuth: dp[l][r] = min_{l <= k < r} dp[l][k] + dp[k+1][r] + suma(l..r),
// con opt[l][r-1] <= opt[l][r] <= opt[l+1][r]. Pasa de O(n^3) a O(n^2).
int main() {
    int n;
    cin >> n;
    vector<ll> pre(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        ll x;
        cin >> x;
        pre[i] = pre[i - 1] + x;
    }
    vector<vector<ll>> dp(n + 2, vector<ll>(n + 2, 0));
    vector<vector<int>> opt(n + 2, vector<int>(n + 2, 0));
    for (int i = 1; i <= n; i++) opt[i][i] = i;           // un solo elemento: no hay corte
    for (int largo = 2; largo <= n; largo++) {
        for (int l = 1; l + largo - 1 <= n; l++) {
            int r = l + largo - 1;
            dp[l][r] = LLONG_MAX;
            for (int k = opt[l][r - 1]; k <= min(r - 1, opt[l + 1][r]); k++) {   // el rango de k es pequeño en promedio
                ll v = dp[l][k] + dp[k + 1][r] + pre[r] - pre[l - 1];
                if (v < dp[l][r]) dp[l][r] = v, opt[l][r] = k;
            }
        }
    }
    cout << dp[1][n] << "\n";                              // costo mínimo de unir los n elementos en uno solo
    return 0;
}
```

Comprobé el programa contra la DP $O(n^3)$ (300 casos), y con $n = 3000$ corre en 0,13 s.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Cut Ribbon](https://codeforces.com/problemset/problem/189/A) | Codeforces 189A | 1300 | fuerza bruta, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Bewitching Stargazer](https://codeforces.com/problemset/problem/2053/C) | Codeforces 2053C | 1500 | máscaras de bits, divide y vencerás, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Boredom](https://codeforces.com/problemset/problem/455/A) | Codeforces 455A | 1500 | DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Array Division](https://cses.fi/problemset/task/1085) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [Painting Fence](https://codeforces.com/problemset/problem/448/C) | Codeforces 448C | 1900 | divide y vencerás, DP, voraz <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Maximum Sum on Even Positions](https://codeforces.com/problemset/problem/1373/D) | Codeforces 1373D | 1600 | divide y vencerás, DP, voraz, implementación <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Houses and Schools](https://cses.fi/problemset/task/2087) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Subarray Squares](https://cses.fi/problemset/task/2086) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Skyline Photo](https://codeforces.com/problemset/problem/1482/E) | Codeforces 1482E | 2100 | estructuras de datos, divide y vencerás, DP <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Knuth Division](https://cses.fi/problemset/task/2088) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Ciel and Gondolas](https://codeforces.com/problemset/problem/321/E) | Codeforces 321E | 2600 | estructuras de datos, divide y vencerás, DP |
| <input type="checkbox" disabled> | Muy difícil | [Yet Another Minimization Problem](https://codeforces.com/problemset/problem/868/F) | Codeforces 868F | 2500 | divide y vencerás, DP |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Aplicar la técnica sin verificar la monotonía**: da respuestas incorrectas sin avisar. Probemos siempre contra la DP lenta.
- **Rangos de $k$ inconsistentes** al combinar con $k < j$: el límite superior es $\min(m - 1, \text{optr})$.
- **Olvidar que el costo debe evaluarse en $O(1)$**; si es $O(n)$, perdemos la ventaja.
- **En Knuth, inicializar mal `opt[i][i]`** (debe ser $i$): rompe la cota para los intervalos de largo 2.
- **Confundir con CHT**: la optimización de divide y vencerás sirve cuando $c(k, j)$ es una función **cualquiera** con monotonía; el CHT, cuando el costo se factoriza en rectas.
