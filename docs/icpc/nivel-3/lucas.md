---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Teorema de Lucas

!!! abstract "En una frase"
    Para un **primo pequeño** $p$, $\binom{n}{k} \bmod p$ lo calculamos multiplicando los coeficientes binomiales de los **dígitos de $n$ y $k$ en base $p$**, lo que nos permite manejar $n$ de hasta $10^{18}$.

## Qué cubre

- El enunciado y por qué funciona.
- Implementación con factoriales hasta $p - 1$.
- Cuándo **no** sirve (módulo grande o compuesto) y alternativas.

## Intuición

Los factoriales $n!$ módulo $p$ se anulan en cuanto $n \ge p$ (contienen el factor $p$), así que la fórmula $\frac{n!}{k!(n-k)!}$ pierde sentido modular para $n$ grande. Entonces, Lucas lo arregla **descomponiendo** el problema por dígitos en base $p$.

## Concepto

Si $n = n_m p^m + \cdots + n_1 p + n_0$ y $k = k_m p^m + \cdots + k_0$ (con dígitos en $[0, p)$):

$$\binom{n}{k} \equiv \prod_{i=0}^{m} \binom{n_i}{k_i} \pmod p$$

con $\binom{a}{b} = 0$ si $b > a$.

- Precalculamos $i! \bmod p$ y su inverso para $i < p$.
- Cada consulta cuesta $O(\log_p n)$.
- Si algún dígito de $k$ es mayor que el de $n$, el binomio vale 0 módulo $p$.

**Si el módulo es compuesto.** Factorizamos $M = \prod p_i^{e_i}$, calculamos el binomio módulo **cada** $p_i^{e_i}$ (Lucas generalizado, o el método de factoriales ignorando múltiplos de $p$) y combinamos con el [teorema chino](../nivel-2/teorema-chino.md).

**Si $p$ es grande ($\approx 10^9$) y $n < p$.** No hace falta Lucas: nos bastan factoriales hasta $n$ y un inverso modular, como en [combinatoria](../nivel-2/combinatoria.md).

## Ejemplo resuelto

**Problema.** Dado un primo $p$ (hasta $10^6$) y $q$ consultas $(n, k)$ con $n$ hasta $10^{18}$, imprima $\binom{n}{k} \bmod p$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Teorema de Lucas: para p primo, C(n, k) mod p = prod C(n_i, k_i) mod p, donde n_i y k_i son los dígitos en base p.
// Útil cuando n es enorme pero p es pequeño (p <= ~1e6): se precalculan factoriales hasta p-1.
ll p;
vector<ll> fact, inv_fact;

ll pot(ll b, ll e) {
    ll r = 1;
    for (b %= p; e; e >>= 1, b = b * b % p)
        if (e & 1) r = r * b % p;
    return r;
}

ll C_chico(ll n, ll k) {                                   // n, k < p
    if (k < 0 || k > n) return 0;
    return fact[n] * inv_fact[k] % p * inv_fact[n - k] % p;
}

ll lucas(ll n, ll k) {
    ll r = 1;
    while (n > 0 || k > 0) {
        r = r * C_chico(n % p, k % p) % p;
        if (r == 0) return 0;
        n /= p, k /= p;
    }
    return r;
}

int main() {
    int q;
    scanf("%lld %d", &p, &q);
    fact.assign(p, 1), inv_fact.assign(p, 1);
    for (ll i = 1; i < p; i++) fact[i] = fact[i - 1] * i % p;
    inv_fact[p - 1] = pot(fact[p - 1], p - 2);
    for (ll i = p - 1; i > 0; i--) inv_fact[i - 1] = inv_fact[i] * i % p;
    while (q--) {
        ll n, k;
        scanf("%lld %lld", &n, &k);
        printf("%lld\n", lucas(n, k));
    }
    return 0;
}
```

Comprobé el programa contra `math.comb` en consultas con $n \le 2000$ para $p \in \{2, 3, 5, 7, 13, 101\}$, y contra una implementación independiente de Lucas en Python para $n$ hasta $10^{18}$ con cuatro primos.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Binomial Coefficients](https://cses.fi/problemset/task/1079) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Creating Strings II](https://cses.fi/problemset/task/1715) | CSES | n/d |  |
| <input type="checkbox" disabled> | Fácil | [Counting Permutations](https://cses.fi/problemset/task/1075) | CSES | n/d |  |
| <input type="checkbox" disabled> | Medio | [D-Function](https://codeforces.com/problemset/problem/1985/G) | Codeforces 1985G | 1600 | combinatoria, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Kuroni and Impossible Calculation](https://codeforces.com/problemset/problem/1305/C) | Codeforces 1305C | 1600 | fuerza bruta, combinatoria, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Count GCD](https://codeforces.com/problemset/problem/1750/D) | Codeforces 1750D | 1800 | combinatoria, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Gerald and Giant Chess](https://codeforces.com/problemset/problem/559/C) | Codeforces 559C | 2200 | combinatoria, DP, matemática, teoría de números |
| <input type="checkbox" disabled> | Difícil | [Placing Rooks](https://codeforces.com/problemset/problem/1342/E) | Codeforces 1342E | 2300 | combinatoria, FFT, matemática |
| <input type="checkbox" disabled> | Difícil | [Modular Stability](https://codeforces.com/problemset/problem/1359/E) | Codeforces 1359E | 2000 | combinatoria, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Partitions](https://codeforces.com/problemset/problem/961/G) | Codeforces 961G | 2700 | combinatoria, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Modular Tetration](https://codeforces.com/problemset/problem/2147/G) | Codeforces 2147G | 3100 | combinatoria, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Present for Vitalik the Philatelist ](https://codeforces.com/problemset/problem/585/E) | Codeforces 585E | 2900 | combinatoria, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Aplicarlo con $p$ compuesto**: el teorema solo vale para primos.
- **Olvidar `k > n`** en un dígito: el binomio de ese dígito es 0, y la respuesta total es 0.
- **Precalcular factoriales hasta $n$** en lugar de hasta $p - 1$.
- **Usar `int`** con $n$ de $10^{18}$: ten cuidado con el overflow.
- **Pensar que Lucas es lento**: para $p = 2$ equivale a comprobar si $k$ es submáscara de $n$ (`(n & k) == k`).
