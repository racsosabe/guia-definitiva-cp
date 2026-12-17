---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Interpolación de Lagrange

!!! abstract "En una frase"
    Un polinomio de grado $\le n$ queda determinado por sus valores en $n + 1$ puntos; la **interpolación de Lagrange** lo evalúa en cualquier $x$ en $O(n)$ si los nodos son $0, 1, \dots, n$, lo que nos permite calcular **sumas de potencias** y **DP polinómicas** para entradas enormes.

## Qué cubre

- La fórmula de Lagrange y su versión $O(n)$ con productos prefijo y sufijo.
- Cuándo se sabe que una cantidad es un polinomio (y de qué grado).
- Aplicación: $1^k + 2^k + \dots + m^k$ con $m$ hasta $10^{18}$.

## Intuición

Si sabemos que una función $f(m)$ es un polinomio de grado $d$, no necesitamos su fórmula: **nos bastan $d + 1$ valores**. Calculamos $f(0), f(1), \dots, f(d)$ a mano (o con una DP lenta) e interpolamos para cualquier $m$.

## Concepto

Para nodos $x_0, \dots, x_n$ distintos:

$$f(x) = \sum_{i=0}^{n} y_i \prod_{j \ne i} \frac{x - x_j}{x_i - x_j}$$

Con nodos consecutivos $x_i = i$ se simplifica. Usamos:

- $\text{pre}_i = \prod_{j<i} (x - j)$ y $\text{suf}_i = \prod_{j \ge i} (x - j)$,
- el denominador $\prod_{j \ne i}(i - j) = i!\,(n - i)!\,(-1)^{n-i}$.

Entonces

$$f(x) = \sum_{i=0}^{n} y_i \cdot \frac{\text{pre}_i \cdot \text{suf}_{i+1}}{i!\,(n-i)!\,(-1)^{n-i}}$$

Todo lo calculamos en $O(n)$ con factoriales inversos (módulo un primo). Si $x \le n$, la respuesta es directamente $y_x$.

**¿Cuándo es polinomio?**

- $\sum_{i=1}^{m} i^k$ es un polinomio de grado $k + 1$ en $m$.
- En una DP donde cada paso suma o multiplica por un polinomio de grado $d$, el resultado tras $m$ pasos suele ser un polinomio en $m$ de grado acotado.
- El número de caminos o configuraciones en una cuadrícula $m \times c$ con $c$ fijo, como función de $m$, es una recurrencia lineal (para ese caso hay [más herramientas](../nivel-2/exponenciacion-matrices.md)).

!!! warning "Módulo y nodos"
    Los nodos deben ser **distintos módulo $p$**, y $n < p$ (los factoriales deben ser invertibles). Si necesitamos $f(x)$ con $x \ge p$, reducimos $x$ módulo $p$ solo si el polinomio está definido módulo $p$; si no, usamos otra técnica.

## Ejemplo resuelto

**Problema.** Dados $k$ y $m$ (hasta $10^{18}$), imprima $1^k + 2^k + \cdots + m^k \bmod (10^9 + 7)$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Interpolación de Lagrange en O(n): un polinomio de grado <= n queda determinado por sus valores en x = 0, 1, ..., n,
// y se puede evaluar en cualquier x con productos prefijo y sufijo y factoriales inversos (sin O(n^2)).
const ll MOD = 1000000007;
ll pot(ll b, ll e) {
    ll r = 1;
    for (b %= MOD; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// y[i] = f(i) para i = 0..n. Devuelve f(x) mod p (x puede ser enorme).
ll lagrange(const vector<ll> &y, ll x) {
    int n = y.size() - 1;
    x %= MOD;
    if (x <= n) return y[x];                               // x coincide con un nodo
    vector<ll> pre(n + 2, 1), suf(n + 2, 1), fact(n + 1, 1), inv_fact(n + 1, 1);
    for (int i = 0; i <= n; i++) pre[i + 1] = pre[i] * ((x - i + MOD) % MOD) % MOD;          // prod_{j<i} (x - j)
    for (int i = n; i >= 0; i--) suf[i] = suf[i + 1] * ((x - i + MOD) % MOD) % MOD;          // prod_{j>=i} (x - j)
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv_fact[n] = pot(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv_fact[i - 1] = inv_fact[i] * i % MOD;
    ll res = 0;
    for (int i = 0; i <= n; i++) {
        // L_i(x) = prod_{j != i} (x - j) / (i - j) = pre[i] * suf[i+1] / (i! * (n-i)! * (-1)^(n-i))
        ll term = y[i] % MOD * pre[i] % MOD * suf[i + 1] % MOD * inv_fact[i] % MOD * inv_fact[n - i] % MOD;
        if ((n - i) % 2) term = (MOD - term) % MOD;
        res = (res + term) % MOD;
    }
    return res;
}

int main() {
    // Ejemplo: S_k(m) = 1^k + 2^k + ... + m^k es un polinomio de grado k + 1 en m.
    // Se calculan k + 2 valores y se interpola para un m enorme.
    ll k, m;
    cin >> k >> m;
    vector<ll> y(k + 2, 0);
    for (int i = 1; i <= k + 1; i++) y[i] = (y[i - 1] + pot(i, k)) % MOD;
    cout << lagrange(y, m) << "\n";
    return 0;
}
```

Comprobé el programa contra la suma directa en 100 pares con $m$ hasta 3000 y $k$ hasta 8, y contra las fórmulas cerradas de $k = 1, 2, 3$ para $m$ hasta $10^{18}$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [AND 0, Sum Big](https://codeforces.com/problemset/problem/1514/B) | Codeforces 1514B | 1200 | máscaras de bits, combinatoria, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Divisible Pairs](https://codeforces.com/problemset/problem/1931/D) | Codeforces 1931D | 1300 | combinatoria, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Ball in Berland](https://codeforces.com/problemset/problem/1475/C) | Codeforces 1475C | 1400 | combinatoria, grafos, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [The Sum of the k-th Powers](https://codeforces.com/problemset/problem/622/F) | Codeforces 622F | 2600 | matemática |
| <input type="checkbox" disabled> | Medio | [Advertising Agency](https://codeforces.com/problemset/problem/1475/E) | Codeforces 1475E | 1600 | combinatoria, matemática, ordenamiento <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Triangle Coloring](https://codeforces.com/problemset/problem/1795/D) | Codeforces 1795D | 1600 | combinatoria, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Cowmpany Cowmpensation](https://codeforces.com/problemset/problem/995/F) | Codeforces 995F | 2700 | combinatoria, DP, matemática, árboles |
| <input type="checkbox" disabled> | Difícil | [Cards](https://codeforces.com/problemset/problem/1278/F) | Codeforces 1278F | 2600 | combinatoria, DP, matemática, teoría de números, probabilidades |
| <input type="checkbox" disabled> | Difícil | [Modular Stability](https://codeforces.com/problemset/problem/1359/E) | Codeforces 1359E | 2000 | combinatoria, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Sky Full of Stars](https://codeforces.com/problemset/problem/997/C) | Codeforces 997C | 2500 | combinatoria, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Count Supersequences](https://codeforces.com/problemset/problem/1838/E) | Codeforces 1838E | 2500 | combinatoria, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Partitions](https://codeforces.com/problemset/problem/961/G) | Codeforces 961G | 2700 | combinatoria, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Asumir que es polinomio sin comprobarlo**: calculemos más valores de los necesarios y verifiquemos que se ajusten.
- **Grado mal contado**: la suma de $k$-ésimas potencias es de grado $k + 1$, no $k$; necesitamos $k + 2$ puntos.
- **División por cero** cuando $x$ coincide con un nodo: tratémoslo aparte (devolvemos $y_x$).
- **Signo $(-1)^{n-i}$ olvidado** en el denominador.
- **Usar $O(n^2)$** con $n$ grande: la versión con prefijos y sufijos es lineal.
