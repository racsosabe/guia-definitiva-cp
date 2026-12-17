---
autor: racsosabe
creado: 2026-12-11
estado: borrador
nivel: "Nivel 0 · Fundamentos"
silabo: "PF1, PF3"
---

# Tipos de datos y desbordamiento

!!! abstract "En una frase"
    Elegir el tipo de dato correcto para que los números no se salgan de rango y la división haga lo que esperamos.

## Qué cubre

- `int`, `long long`, `double`, `char`, `bool`.
- Desbordamiento (*overflow*) y cuándo usar `long long`.
- División entera y módulo, incluso con negativos.
- Por qué no comparar decimales con `==`.

## Concepto

| Tipo | Rango aproximado | Cuándo usarlo |
|---|---|---|
| `int` | $\pm 2 \times 10^9$ (±2 147 483 647) | Contadores, índices, valores pequeños |
| `long long` | $\pm 9 \times 10^{18}$ | Sumas y productos grandes; el valor por defecto si dudamos |
| `double` | ~15 dígitos de precisión | Medias, geometría; **no** para contar |
| `char` | un carácter | Letras y símbolos |
| `bool` | verdadero o falso | Marcas |

!!! warning "Desbordamiento"
    Si un `int` pasa de 2 147 483 647, el resultado es incorrecto **sin avisar** (en C++ es comportamiento indefinido). La suma de dos números de $10^9$ ya no cabe en un `int`.

**Regla práctica.** Si la respuesta puede pasar de $2 \times 10^9$, usemos `long long` para las variables que acumulan. Y si multiplicamos dos `int`, convirtamos antes: `1LL * a * b`.

**División y módulo.** `7 / 2 = 3` (descarta la parte decimal). Con negativos, `-7 / 2 = -3` y `-7 % 2 = -1`. Si queremos un módulo siempre positivo, usamos `((x % m) + m) % m`.

## Ejemplo resuelto

**Problema.** Dado $n$ (hasta $10^9$), calcule $1 + 2 + \dots + n$.

La fórmula es $\frac{n(n+1)}{2}$. Con $n = 10^9$, $n(n+1)$ es unos $10^{18}$, que **no cabe en `int`** pero sí en `long long`.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    cout << n * (n + 1) / 2 << "\n";
    return 0;
}
```

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Missing Number](https://cses.fi/problemset/task/1083) | CSES | n/d | usa la suma `n(n+1)/2` y restas lo leído. |
| <input type="checkbox" disabled> | Fácil | [Increasing Array](https://cses.fi/problemset/task/1094) | CSES | n/d | la respuesta puede ser enorme; usa `long long`. |
| <input type="checkbox" disabled> | Fácil | [Theatre Square](https://codeforces.com/problemset/problem/1/A) | Codeforces 1A | 1000 | matemática |
| <input type="checkbox" disabled> | Medio | [Trailing Zeros](https://cses.fi/problemset/task/1618) | CSES | n/d | pura matemática con divisiones enteras. |
| <input type="checkbox" disabled> | Medio | [T-primes](https://codeforces.com/problemset/problem/230/B) | Codeforces 230B | 1300 | búsqueda binaria, implementación, matemática, teoría de números |
| <input type="checkbox" disabled> | Medio | [Jzzhu and Sequences](https://codeforces.com/problemset/problem/450/B) | Codeforces 450B | 1300 | implementación, matemática |
| <input type="checkbox" disabled> | Difícil | [Digit Queries](https://cses.fi/problemset/task/2431) | CSES | n/d |  |
| <input type="checkbox" disabled> | Difícil | [Powered Addition](https://codeforces.com/problemset/problem/1338/A) | Codeforces 1338A | 1500 | voraz, matemática |
| <input type="checkbox" disabled> | Difícil | [Row GCD](https://codeforces.com/problemset/problem/1458/A) | Codeforces 1458A | 1600 | matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [The least round way](https://codeforces.com/problemset/problem/2/B) | Codeforces 2B | 2000 | DP, matemática |
| <input type="checkbox" disabled> | Muy difícil | [Seller Bob](https://codeforces.com/problemset/problem/18/D) | Codeforces 18D | 2000 | fuerza bruta, DP, voraz |
| <input type="checkbox" disabled> | Muy difícil | [The Child and Sequence](https://codeforces.com/problemset/problem/438/D) | Codeforces 438D | 2300 | estructuras de datos, matemática <!-- sugerido por etiquetas: revisar --> |

## Errores comunes

- Declarar `int` la suma que acumula muchos valores.
- Escribir `long long x = a * b;` con $a$ y $b$ enteros: el producto ya hizo overflow antes de guardarse. Usemos `1LL * a * b`.
- Comparar decimales con `==`. Mejor usemos `abs(a - b) < 1e-9`.
- Olvidar que `/` entre enteros es división entera.
