---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo (división modular)"
---

# Combinatoria con factoriales e inversos

!!! abstract "En una frase"
    Calculamos coeficientes binomiales enormes módulo un primo, y respondemos cada consulta en $O(1)$.

!!! warning "Este tema NO está en el sílabo de la IOI"
    Esta técnica depende de la **división modular**, que el sílabo de la IOI excluye. El conteo que sí está en el sílabo (factoriales, binomiales, triángulo de Pascal, inclusión-exclusión) está en [Conteo básico](conteo.md). Esta página sirve para el ICPC y Codeforces.

## Qué cubre

- Factoriales, permutaciones y combinaciones.
- El coeficiente binomial $\binom{n}{k}$.
- Precalcular factoriales e inversos para responder en $O(1)$.

## Concepto

| Idea | Fórmula |
|---|---|
| Ordenar $n$ elementos distintos | $n!$ |
| Elegir $k$ de $n$ sin importar el orden | $\dbinom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$ |
| Ordenar $n$ elementos con repetidos (cantidades $c_1, c_2, \dots$) | $\dfrac{n!}{c_1!\,c_2!\cdots}$ |
| Repartir $n$ objetos iguales entre $k$ personas | $\dbinom{n+k-1}{k-1}$ |

Como las respuestas son enormes, nos las piden módulo $p = 10^9 + 7$. La división la hacemos con el **inverso modular** (ver [Inverso modular](inverso-modular.md)):

$$\frac{a}{b} \equiv a \cdot b^{\,p-2} \pmod p$$

**Precalculamos una vez:**

1. `fact[i]` $= i! \bmod p$ para $i$ hasta $N$.
2. `inv_fact[N]` $= N!^{\,p-2} \bmod p$ y luego `inv_fact[i-1]` $=$ `inv_fact[i]` $\cdot\, i \bmod p$.
3. $\dbinom{n}{k} \equiv$ `fact[n]` $\cdot$ `inv_fact[k]` $\cdot$ `inv_fact[n-k]`.

## Ejemplo resuelto

**Problema.** Responda $q$ consultas `a b`: calcule $\binom{a}{b} \bmod (10^9 + 7)$, con $a \le 10^6$.

```cpp
#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1'000'000'007;
const int N = 1'000'000;

long long power(long long a, long long b) {
    long long r = 1;
    a %= MOD;
    while (b > 0) {
        if (b & 1) r = r * a % MOD;
        a = a * a % MOD;
        b >>= 1;
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<long long> fact(N + 1), inv_fact(N + 1);
    fact[0] = 1;
    for (int i = 1; i <= N; i++) fact[i] = fact[i - 1] * i % MOD;
    inv_fact[N] = power(fact[N], MOD - 2);
    for (int i = N; i >= 1; i--) inv_fact[i - 1] = inv_fact[i] * i % MOD;

    int q;
    cin >> q;
    while (q--) {
        int a, b;
        cin >> a >> b;
        if (b < 0 || b > a) { cout << 0 << "\n"; continue; }
        cout << fact[a] * inv_fact[b] % MOD * inv_fact[a - b] % MOD << "\n";
    }
    return 0;
}
```

Preparación: $O(N)$. Cada consulta: $O(1)$. Para $\binom{5}{2}$, el programa imprime `10`.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Wet Shark and Bishops](https://codeforces.com/problemset/problem/621/B) | Codeforces 621B | 1300 | combinatoria, implementación |
| <input type="checkbox" disabled> | Fácil | [Chocolate](https://codeforces.com/problemset/problem/617/B) | Codeforces 617B | 1300 | combinatoria |
| <input type="checkbox" disabled> | Fácil | [AND 0, Sum Big](https://codeforces.com/problemset/problem/1514/B) | Codeforces 1514B | 1200 | máscaras de bits, combinatoria, matemática |
| <input type="checkbox" disabled> | Medio | [Binomial Coefficients](https://cses.fi/problemset/task/1079) | CSES | n/d | es el ejemplo. |
| <input type="checkbox" disabled> | Medio | [Creating Strings II](https://cses.fi/problemset/task/1715) | CSES | n/d | permutaciones de un texto con letras repetidas. |
| <input type="checkbox" disabled> | Medio | [Distributing Apples](https://cses.fi/problemset/task/1716) | CSES | n/d | repartir objetos iguales entre personas. |
| <input type="checkbox" disabled> | Difícil | [Christmas Party](https://cses.fi/problemset/task/1717) | CSES | n/d | desordenamientos (cada persona recibe un regalo que no es el suyo). |
| <input type="checkbox" disabled> | Difícil | [Bracket Sequences I](https://cses.fi/problemset/task/2064) | CSES | n/d | números de Catalan. |
| <input type="checkbox" disabled> | Difícil | [Classy Numbers](https://codeforces.com/problemset/problem/1036/C) | Codeforces 1036C | 1900 | combinatoria, DP |
| <input type="checkbox" disabled> | Muy difícil | [Different Subsets For All Tuples](https://codeforces.com/problemset/problem/660/E) | Codeforces 660E | 2300 | combinatoria, matemática |
| <input type="checkbox" disabled> | Muy difícil | [Jzzhu and Numbers](https://codeforces.com/problemset/problem/449/D) | Codeforces 449D | 2400 | máscaras de bits, combinatoria, DP |
| <input type="checkbox" disabled> | Muy difícil | [Farm Game](https://codeforces.com/problemset/problem/1942/E) | Codeforces 1942E | 2300 | combinatoria, juegos |

## Errores comunes

- Calcular $n!$ sin módulo y desbordar: ten cuidado con el overflow.
- Multiplicar tres números sin aplicar `% MOD` entre cada producto.
- Calcular el inverso de cada factorial por separado con potencia rápida: es $O(N \log \text{MOD})$; el truco de ir hacia atrás es $O(N)$.
- No tratar el caso $b > a$ (la respuesta es 0).
