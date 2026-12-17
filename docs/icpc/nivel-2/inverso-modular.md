---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "Fuera del sílabo (excluido)"
---

# Inverso modular y división

!!! abstract "En una frase"
    Para dividir módulo un primo, en vez de dividir entre $b$ multiplicamos por su inverso $b^{-1}$.

!!! warning "Este tema NO está en el sílabo de la IOI"
    El sílabo de la IOI excluye de forma explícita la **división modular y los elementos inversos**: en la IOI no hará falta para resolver ningún problema. Sí aparece en el ICPC y en Codeforces. Si tu meta es la IOI, puedes saltarte esta página.

## Qué cubre

- Por qué la división no funciona como la suma y el producto.
- El inverso por el pequeño teorema de Fermat.
- Cuándo **no** sirve.

## Concepto

La suma, la resta y el producto se pueden hacer "módulo $m$" paso a paso (ver [Aritmética modular](../nivel-1/modular.md)). Pero la **división** no: $(a / b) \bmod m$ no es $((a \bmod m) / (b \bmod m)) \bmod m$.

Si $m$ es **primo** (como $10^9 + 7$) y $b$ no es múltiplo de $m$, el inverso de $b$ es el número $b^{-1}$ tal que $b \cdot b^{-1} \equiv 1 \pmod m$. Por el pequeño teorema de Fermat tenemos que:

$$b^{-1} \equiv b^{\,m-2} \pmod m$$

y entonces

$$\frac{a}{b} \equiv a \cdot b^{\,m-2} \pmod m$$

Lo calculamos con la potencia rápida, en $O(\log m)$.

## Ejemplo resuelto

**Problema.** Dados $t$ casos con $a$ y $b$ (con $b$ no múltiplo de $10^9 + 7$), imprima $a / b$ módulo $10^9 + 7$, entendido como $a \cdot b^{-1}$.

```cpp
#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1'000'000'007;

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

long long inverso(long long b) {
    return power(b, MOD - 2);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        cout << a % MOD * inverso(b) % MOD << "\n";
    }
    return 0;
}
```

Para `10 2`, el programa imprime `5` (porque $10 / 2 = 5$), y para `7 3`, imprime `333333338`.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Lucky Division](https://codeforces.com/problemset/problem/122/A) | Codeforces 122A | 1000 | fuerza bruta, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Multiplication Table](https://codeforces.com/problemset/problem/577/A) | Codeforces 577A | 1000 | implementación, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Minimum LCM](https://codeforces.com/problemset/problem/1765/M) | Codeforces 1765M | 1000 | matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Exponentiation II](https://cses.fi/problemset/task/1712) | CSES | n/d | el exponente es $b^c$; usa Fermat para reducirlo módulo $m - 1$. |
| <input type="checkbox" disabled> | Medio | [k-th divisor](https://codeforces.com/problemset/problem/762/A) | Codeforces 762A | 1400 | matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [LCM Challenge](https://codeforces.com/problemset/problem/235/A) | Codeforces 235A | 1600 | teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Binomial Coefficients](https://cses.fi/problemset/task/1079) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Beautiful Numbers](https://codeforces.com/problemset/problem/300/C) | Codeforces 300C | 1800 | fuerza bruta, combinatoria |
| <input type="checkbox" disabled> | Difícil | [Gerald and Giant Chess](https://codeforces.com/problemset/problem/559/C) | Codeforces 559C | 2200 | combinatoria, DP, matemática, teoría de números |
| <input type="checkbox" disabled> | Muy difícil | [Bracket Sequences I](https://cses.fi/problemset/task/2064) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Inversion Probability](https://cses.fi/problemset/task/1728) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Placing Rooks](https://codeforces.com/problemset/problem/1342/E) | Codeforces 1342E | 2300 | combinatoria, FFT, matemática |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

**Para pensar**

- [ ] [Combinatoria con factoriales e inversos](combinatoria.md): el uso más común del inverso.

## Errores comunes

- Usar el inverso por Fermat cuando el módulo **no es primo**: el resultado es incorrecto.
- Calcular el inverso cuando $b$ es múltiplo de $m$ (no existe).
- Olvidar el `% MOD` al multiplicar: `a * inverso(b)` puede dar overflow.
