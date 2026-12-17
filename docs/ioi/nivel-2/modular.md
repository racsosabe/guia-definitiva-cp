---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "NG, AL3a"
---

# Aritmética modular y potencia rápida

!!! abstract "En una frase"
    Trabajamos con restos para que los resultados enormes quepan en un `long long`, y calculamos potencias grandes en $O(\log n)$.

## Qué cubre

- Por qué los problemas piden "módulo $10^9 + 7$".
- Suma, resta y producto módulo $m$.
- Potencia rápida.

!!! info "Lo que el sílabo de la IOI incluye (y lo que no)"
    El sílabo de la IOI incluye la aritmética modular **básica**: suma, resta y multiplicación. La **división modular y los inversos** están explícitamente **excluidos**: nunca hará falta para resolver un problema de la IOI. Si quieres verlos (aparecen en el ICPC y en Codeforces), están en [Inverso modular](../../icpc/nivel-2/inverso-modular.md), fuera del track.

## Intuición

Cuando una respuesta tiene millones de dígitos (por ejemplo, $2^{100000000}$), el enunciado nos pide solo el **resto** al dividir entre un número $m$, casi siempre $10^9 + 7$. La clave es que podemos sacar el resto **en cada paso**, sin cambiar el resultado final.

## Concepto

$$
\begin{aligned}
(a + b) \bmod m &= \big((a \bmod m) + (b \bmod m)\big) \bmod m \\
(a - b) \bmod m &= \big((a \bmod m) - (b \bmod m) + m\big) \bmod m \\
(a \cdot b) \bmod m &= \big((a \bmod m) \cdot (b \bmod m)\big) \bmod m
\end{aligned}
$$

**Potencia rápida.** En vez de multiplicar $b$ veces, usamos la representación binaria de $b$. Cuesta $O(\log b)$:

$$
a^b =
\begin{cases}
\left(a^{b/2}\right)^2 & \text{si } b \text{ es par} \\
a \cdot \left(a^{(b-1)/2}\right)^2 & \text{si } b \text{ es impar}
\end{cases}
$$

```cpp
const long long MOD = 1'000'000'007;

long long power(long long a, long long b, long long m = MOD) {
    long long r = 1 % m;
    a %= m;
    while (b > 0) {
        if (b & 1) r = r * a % m;
        a = a * a % m;
        b >>= 1;
    }
    return r;
}
```

## Ejemplo resuelto

**Problema.** Dados $t$ casos, cada uno con $a$ y $b$, imprima $a^b \bmod (10^9 + 7)$.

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

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        cout << power(a, b) << "\n";
    }
    return 0;
}
```

Para `3 4`, el programa imprime `81`; para `2 10`, `1024`.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Bit Strings](https://cses.fi/problemset/task/1617) | CSES | n/d | cuenta `2ⁿ` módulo 10⁹ + 7. |
| <input type="checkbox" disabled> | Fácil | [Kill Demodogs](https://codeforces.com/problemset/problem/1731/B) | Codeforces 1731B | 1100 | voraz, matemática |
| <input type="checkbox" disabled> | Fácil | [Remainder](https://codeforces.com/problemset/problem/1165/A) | Codeforces 1165A | 1100 | implementación, matemática |
| <input type="checkbox" disabled> | Medio | [Exponentiation](https://cses.fi/problemset/task/1095) | CSES | n/d | es el ejemplo de arriba. |
| <input type="checkbox" disabled> | Medio | [Dice Combinations](https://cses.fi/problemset/task/1633) | CSES | n/d | una DP cuyo resultado se pide módulo $10^9 + 7$ y solo usa sumas (ver [Introducción a DP](dp-intro.md)). |
| <input type="checkbox" disabled> | Medio | [Orac and Models](https://codeforces.com/problemset/problem/1350/B) | Codeforces 1350B | 1400 | DP, matemática, teoría de números |
| <input type="checkbox" disabled> | Difícil | [Points and Powers of Two](https://codeforces.com/problemset/problem/988/D) | Codeforces 988D | 1800 | fuerza bruta, matemática |
| <input type="checkbox" disabled> | Difícil | [Power Products](https://codeforces.com/problemset/problem/1225/D) | Codeforces 1225D | 1800 | hashing, matemática, teoría de números |
| <input type="checkbox" disabled> | Difícil | [Remainders Game](https://codeforces.com/problemset/problem/687/B) | Codeforces 687B | 1800 | teorema chino del resto, matemática, teoría de números |
| <input type="checkbox" disabled> | Muy difícil | [Throwing Dice](https://cses.fi/problemset/task/1096) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [The Sum of the k-th Powers](https://codeforces.com/problemset/problem/622/F) | Codeforces 622F | 2600 | matemática |
| <input type="checkbox" disabled> | Muy difícil | [Pairwise Modulo](https://codeforces.com/problemset/problem/1553/F) | Codeforces 1553F | 2300 | estructuras de datos, matemática |

## Errores comunes

- Olvidar el `% MOD` en alguna operación y desbordar: ten cuidado, que a veces solo falla con casos grandes.
- Restar sin sumar `MOD` antes: puede dar un resultado negativo.
- Calcular el producto de dos números cercanos a $10^9$ en `int`: usemos `long long`.
