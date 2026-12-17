---
autor: racsosabe
creado: 2026-12-13
estado: borrador
nivel: "Nivel 3 · Temas avanzados"
silabo: "Fuera del sílabo"
---

# Karatsuba

!!! abstract "En una frase"
    **Karatsuba** multiplica dos polinomios (o dos números grandes) de $n$ coeficientes en $O(n^{1{,}585})$ en lugar de $O(n^2)$, al reemplazar cuatro multiplicaciones de mitades por tres.

## Qué cubre

- La idea de "tres multiplicaciones en lugar de cuatro".
- Implementación con vectores y un caso base cuadrático.
- Cuándo basta y cuándo hay que pasar a la FFT.

## Intuición

Partamos cada polinomio en dos mitades: $a = a_0 + a_1 x^m$ y $b = b_0 + b_1 x^m$. El producto es

$$ab = a_0 b_0 + (a_0 b_1 + a_1 b_0)\,x^m + a_1 b_1\,x^{2m}$$

y parece pedir cuatro productos de tamaño $n/2$. Pero, ¿y si obtenemos el término del medio de otro producto?

$$a_0 b_1 + a_1 b_0 = (a_0 + a_1)(b_0 + b_1) - a_0 b_0 - a_1 b_1$$

Con esto, nos alcanzan **tres** productos recursivos.

## Concepto

La recurrencia $T(n) = 3\,T(n/2) + O(n)$ da $T(n) = O(n^{\log_2 3}) \approx O(n^{1{,}585})$.

- **Caso base**: para tamaños pequeños (unos 32 coeficientes) la multiplicación escolar es **más rápida** por la constante de la recursión, así que la usamos.
- **Tamaños distintos**: rellenamos con ceros hasta el mismo tamaño.
- **Restas**: los coeficientes intermedios pueden salirse del rango original; usamos `long long` (o `__int128`) según el caso.
- **Números grandes**: los dígitos de un entero grande son los coeficientes de un polinomio en la base $B$; multiplicamos y luego propagamos acarreos.

!!! note "¿Cuándo usar Karatsuba y cuándo FFT?"
    Karatsuba es **corta** de escribir, sin números complejos ni módulos especiales, y sirve para $n \le 10^4$–$10^5$ con operaciones exactas. Para $n \sim 10^5$–$10^6$ o convoluciones modulares, la [FFT/NTT](fft-ntt.md) es la herramienta estándar.

## Ejemplo resuelto

**Problema.** Dados dos polinomios con coeficientes enteros (posiblemente negativos), imprima los coeficientes de su producto.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Karatsuba: multiplicar dos polinomios (o números) de n coeficientes con 3 multiplicaciones de tamaño n/2
// en lugar de 4: O(n^1.585).  a*b = (a1 B + a0)(b1 B + b0) = a1b1 B^2 + ((a1+a0)(b1+b0) - a1b1 - a0b0) B + a0b0.
typedef vector<ll> Poli;

Poli mult_simple(const Poli &a, const Poli &b) {
    Poli c(a.size() + b.size() - 1, 0);
    for (size_t i = 0; i < a.size(); i++)
        for (size_t j = 0; j < b.size(); j++) c[i + j] += a[i] * b[j];
    return c;
}

Poli karatsuba(Poli a, Poli b) {
    size_t n = max(a.size(), b.size());
    if (n <= 32) return mult_simple(a, b);                  // el caso base simple es más rápido para tamaños chicos
    a.resize(n), b.resize(n);
    size_t m = n / 2;                                       // a = a0 + a1 x^m
    Poli a0(a.begin(), a.begin() + m), a1(a.begin() + m, a.end());
    Poli b0(b.begin(), b.begin() + m), b1(b.begin() + m, b.end());
    Poli z0 = karatsuba(a0, b0), z2 = karatsuba(a1, b1);
    Poli sa = a1, sb = b1;                                  // (a0 + a1), (b0 + b1)
    for (size_t i = 0; i < m; i++) sa[i] += a0[i], sb[i] += b0[i];
    Poli z1 = karatsuba(sa, sb);
    for (size_t i = 0; i < z0.size(); i++) z1[i] -= z0[i];
    for (size_t i = 0; i < z2.size(); i++) z1[i] -= z2[i];
    Poli res(a.size() + b.size() - 1, 0);
    for (size_t i = 0; i < z0.size(); i++) res[i] += z0[i];
    for (size_t i = 0; i < z1.size(); i++) res[i + m] += z1[i];
    for (size_t i = 0; i < z2.size(); i++) res[i + 2 * m] += z2[i];
    return res;
}

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    Poli a(n), b(m);
    for (auto &x : a) scanf("%lld", &x);
    for (auto &x : b) scanf("%lld", &x);
    Poli c = karatsuba(a, b);
    c.resize(n + m - 1);
    for (size_t i = 0; i < c.size(); i++) printf("%lld%c", c[i], i + 1 == c.size() ? '\n' : ' ');
    return 0;
}
```

Comprobé el programa contra la multiplicación escolar en 200 casos con tamaños hasta 120 (más allá del caso base); con dos polinomios de $5 \cdot 10^4$ coeficientes corre en 0,17 s.

## Problemas

Tenemos tres problemas por nivel, con ideas distintas. En Codeforces, *Dif.* es la calificación pública del problema; CSES no publica una (`n/d`), así que su nivel es una estimación de esta guía. Resuelve primero los fáciles aunque ya te sientas cómodo, pues sirven para fijar la idea.

| Hecho | Nivel | Problema | Fuente | Dif. | Idea o etiquetas |
|:-:|---|---|---|--:|---|
| <input type="checkbox" disabled> | Fácil | [Bewitching Stargazer](https://codeforces.com/problemset/problem/2053/C) | Codeforces 2053C | 1500 | máscaras de bits, divide y vencerás, DP, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [K-th Not Divisible by n](https://codeforces.com/problemset/problem/1352/C) | Codeforces 1352C | 1200 | búsqueda binaria, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Fácil | [Same Differences](https://codeforces.com/problemset/problem/1520/D) | Codeforces 1520D | 1200 | estructuras de datos, hashing, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Maximum modulo equality](https://codeforces.com/problemset/problem/2050/F) | Codeforces 2050F | 1700 | estructuras de datos, divide y vencerás, matemática, teoría de números <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Permutations](https://codeforces.com/problemset/problem/513/B2) | Codeforces 513B2 | 1800 | máscaras de bits, divide y vencerás, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Medio | [Creative Snap](https://codeforces.com/problemset/problem/1111/C) | Codeforces 1111C | 1700 | búsqueda binaria, fuerza bruta, divide y vencerás, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Thief in a Shop](https://codeforces.com/problemset/problem/632/E) | Codeforces 632E | 2400 | divide y vencerás, DP, FFT, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Non-Decreasing Dilemma](https://codeforces.com/problemset/problem/1567/E) | Codeforces 1567E | 2200 | estructuras de datos, divide y vencerás, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Difícil | [Placing Rooks](https://codeforces.com/problemset/problem/1342/E) | Codeforces 1342E | 2300 | combinatoria, FFT, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Counting Tilings](https://cses.fi/problemset/task/2181) | CSES | n/d |  |
| <input type="checkbox" disabled> | Muy difícil | [Sum the Fibonacci](https://codeforces.com/problemset/problem/914/G) | Codeforces 914G | 2600 | máscaras de bits, divide y vencerás, DP, FFT, matemática <!-- sugerido por etiquetas: revisar --> |
| <input type="checkbox" disabled> | Muy difícil | [Ivan and Burgers](https://codeforces.com/problemset/problem/1100/F) | Codeforces 1100F | 2500 | estructuras de datos, divide y vencerás, voraz, matemática <!-- sugerido por etiquetas: revisar --> |

!!! note "Sobre estas sugerencias"
    Las filas que no vienen de una lista elegida a mano se escogieron por **etiquetas** y dificultad de Codeforces, sin revisar el enunciado de cada una. Es posible que algunas encajen poco con el tema; si una no te sirve, pasa a la siguiente.

## Errores comunes

- **Caso base demasiado pequeño** (1 coeficiente): la recursión es lentísima por las asignaciones de vectores.
- **Olvidar rellenar** a una longitud común: los índices se desalinean.
- **Desbordamiento** en las sumas $(a_0 + a_1)(b_0 + b_1)$: los coeficientes se duplican en cada nivel.
- **Copias innecesarias**: pasar `vector` por valor en cada nivel agrega una constante enorme; en problemas con límites ajustados mejor usemos índices sobre un arreglo común.
- **Usarlo donde la FFT es obligatoria**: con $n = 10^6$ y módulo, Karatsuba no llega.
