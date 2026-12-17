---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 2 · Temas intermedios"
silabo: "NG, AL3a"
---

# Divisibilidad, MCD y criba

!!! abstract "En una frase"
    Aprendemos a calcular el máximo común divisor, encontrar números primos y factorizar de forma rápida.

## Qué cubre

- MCD y MCM.
- Primalidad en $O(\sqrt{n})$.
- Criba de Eratóstenes.
- Factorización y conteo de divisores.

## Concepto

**MCD y MCM.** En C++17 están en `<numeric>`: `gcd(a, b)` y `lcm(a, b)`. La relación `mcm(a, b) = a / mcd(a, b) * b` evita el overflow si hacemos la división primero.

**¿Es primo?** Probamos divisores hasta $\sqrt{n}$: $O(\sqrt{n})$ por número.

**Criba de Eratóstenes.** Para muchos números a la vez, tachamos los múltiplos de cada primo. Para $N = 10^6$ es prácticamente instantáneo ($O(N \log \log N)$).

**Criba con el menor factor primo (`spf`).** Guardamos, para cada número, su menor factor primo. Así podemos factorizar cualquier $x \le N$ en $O(\log x)$: vamos dividiendo entre `spf[x]`.

## Ejemplo resuelto

**Problema.** Hay $q$ consultas; cada una da un número $x \le 10^6$. Imprima cuántos divisores tiene.

**Idea.** Si $x = p_1^{e_1} \cdot p_2^{e_2} \cdots$, la cantidad de divisores es $(e_1+1)(e_2+1)\cdots$. Con la criba `spf` factorizamos rápido.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    const int N = 1'000'000;
    vector<int> spf(N + 1, 0);
    for (int i = 2; i <= N; i++)
        if (spf[i] == 0)
            for (int j = i; j <= N; j += i)
                if (spf[j] == 0) spf[j] = i;

    int q;
    cin >> q;
    while (q--) {
        int x;
        cin >> x;
        long long divisores = 1;
        while (x > 1) {
            int p = spf[x], e = 0;
            while (x % p == 0) { x /= p; e++; }
            divisores *= (e + 1);
        }
        cout << divisores << "\n";
    }
    return 0;
}
```

La criba cuesta $O(N \log \log N)$ una sola vez; cada consulta, $O(\log x)$.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [T-primes](https://codeforces.com/problemset/problem/230/B) | Codeforces 230B | 1300 | búsqueda binaria, implementación, matemática, teoría de números |
| <input type="checkbox" disabled> | Fácil | [Coprime](https://codeforces.com/problemset/problem/1742/D) | Codeforces 1742D | 1100 | fuerza bruta, voraz, teoría de números |
| <input type="checkbox" disabled> | Fácil | [Buying Shovels](https://codeforces.com/problemset/problem/1360/D) | Codeforces 1360D | 1300 | matemática, teoría de números |
| <input type="checkbox" disabled> | Medio | [Counting Divisors](https://cses.fi/problemset/task/1713) | CSES | n/d | es el ejemplo. |
| <input type="checkbox" disabled> | Medio | [Common Divisors](https://cses.fi/problemset/task/1081) | CSES | n/d | el mayor número que divide a dos del conjunto; cuenta múltiplos con un arreglo de frecuencias. |
| <input type="checkbox" disabled> | Medio | [Modified GCD](https://codeforces.com/problemset/problem/75/C) | Codeforces 75C | 1600 | búsqueda binaria, teoría de números |
| <input type="checkbox" disabled> | Difícil | [Sum of Divisors](https://cses.fi/problemset/task/1082) | CSES | n/d | suma de divisores hasta `n` agrupando por el valor de `n / d`. |
| <input type="checkbox" disabled> | Difícil | [Enlarge GCD](https://codeforces.com/problemset/problem/1034/A) | Codeforces 1034A | 1800 | teoría de números |
| <input type="checkbox" disabled> | Difícil | [Petya and Divisors](https://codeforces.com/problemset/problem/111/B) | Codeforces 111B | 1900 | búsqueda binaria, estructuras de datos, teoría de números |
| <input type="checkbox" disabled> | Muy difícil | [Divisor Analysis](https://cses.fi/problemset/task/2182) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Counting Coprime Pairs](https://cses.fi/problemset/task/2417) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Coprime Arrays](https://codeforces.com/problemset/problem/915/G) | Codeforces 915G | 2300 | matemática, teoría de números |

## Errores comunes

- Probar divisores hasta $n$ en vez de hasta $\sqrt{n}$.
- Escribir `i * i <= n` con $i$ entero y $n$ grande: hay overflow. Usa `long long`.
- Calcular `a * b / gcd(a, b)`: el producto puede desbordar. Mejor usemos `a / gcd(a, b) * b`.
- Olvidar que 1 no es primo.
